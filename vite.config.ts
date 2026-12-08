import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { PADRAO, SITE, redirecionamentos, rotas, tituloCompleto } from "./src/data/seo";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Depois do build: um index.html por pagina, com titulo, descricao, canonical,
 * Open Graph e (nas paginas em construcao) noindex ja gravados, mais o
 * sitemap.xml e o _redirects (Cloudflare). Tudo sai de src/data/seo.ts.
 * Assim o Google e a previa de link do WhatsApp/LinkedIn, que nao rodam o
 * JavaScript, veem cada pagina com o proprio nome.
 */
function paginasEstaticas(): Plugin {
  let saida = "dist";
  return {
    name: "paginas-estaticas",
    apply: "build",
    configResolved(c) {
      saida = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(saida, "index.html"), "utf-8");
      const lista = rotas();
      for (const r of lista) {
        if (r.caminho === "/") continue;
        const titulo = esc(tituloCompleto(r.titulo));
        const descricao = esc(r.descricao);
        const url = `${SITE}${r.caminho}`;
        let html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${titulo}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${descricao}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${titulo}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${descricao}`)
          // Texto para quem le sem JavaScript: o nome e o resumo da pagina.
          .replace(/(<div id="root">\s*<main>\s*)<h1>[^<]*<\/h1>\s*<p>[^<]*<\/p>/, `$1<h1>${esc(r.titulo ?? PADRAO.titulo)}</h1>\n        <p>${descricao}</p>`);
        if (!r.indexar) html = html.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
        const pasta = path.join(saida, r.caminho);
        fs.mkdirSync(pasta, { recursive: true });
        fs.writeFileSync(path.join(pasta, "index.html"), html);
      }
      const hoje = new Date().toISOString().slice(0, 10);
      const urls = lista.filter((r) => r.indexar).map((r) => `  <url><loc>${SITE}${r.caminho}</loc><lastmod>${hoje}</lastmod></url>`);
      fs.writeFileSync(
        path.join(saida, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(saida, "_redirects"), redirecionamentos().map((r) => `${r.de} ${r.para} ${r.codigo}`).join("\n") + "\n");
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), paginasEstaticas()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // So o react vai em chunk nomeado, porque ele e mesmo carga inicial.
        //
        // Recharts NAO entra aqui de proposito. Nomear um manualChunk faz o
        // Vite trata-lo como parte do grafo inicial e escrever um
        // <link rel="modulepreload"> no index.html — o que baixava a biblioteca
        // no load e anulava o lazy do painel de dados. Sem a entrada, o Rollup
        // separa sozinho a partir do import dinamico, e ai o chunk so e buscado
        // quando a secao entra em cena.
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
}));
