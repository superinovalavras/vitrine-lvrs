/**
 * Titulo, descricao e indexacao de cada endereco do site. Sai de menu.ts, e
 * serve a dois lugares:
 *  - CabecalhoDaRota (App.tsx), que acerta as tags do <head> ao navegar;
 *  - o build (vite.config.ts), que grava um index.html por pagina com essas
 *    tags, o sitemap.xml e o _redirects. Quem le o HTML sem rodar JavaScript
 *    (Google, previa do WhatsApp e do LinkedIn) ve a pagina certa.
 *
 * Sem import com "@/": o vite.config.ts tambem importa este arquivo.
 */
import { ATENDIMENTO, FERRAMENTAS, NOTICIAS, REDIRECIONA, SECOES } from "./menu";

export const SITE = "https://lvrs.com.br";

export const PADRAO = {
  titulo: "Lavras, a capital brasileira do futuro do alimento",
  descricao: "Ciência, talento, logística e um governo que facilita: conheça as vocações econômicas de Lavras.",
};

/**
 * Paginas de secao que ja tem conteudo (PRONTAS em App.tsx). As demais paginas
 * de secao mostram "em construcao" e ficam fora do Google ate a fase delas.
 */
export const PAGINAS_PRONTAS = ["/conexoes/vitrine-vdi", "/empreenda/trilha", "/conexoes/sandbox"];

const VOCACOES_SEO: Record<string, string> = {
  Agro: "Do Cerrado ao celeiro do mundo: insumos, máquinas, biológicos e agricultura de precisão em Lavras.",
  Food: "Muito além do agronegócio: a cadeia inteira do alimento, da pesquisa ao mercado, em Lavras.",
  Tech: "A cidade que constrói a própria tecnologia: automação, startups da universidade e sandbox regulatório.",
};

export type MetaRota = {
  caminho: string;
  /** Sem titulo: o padrao da home. */
  titulo?: string;
  descricao: string;
  /** false: pagina em construcao, fica com noindex e fora do sitemap. */
  indexar: boolean;
};

/** Titulo da aba: "Pagina | Lavras", ou o padrao na home. */
export const tituloCompleto = (titulo?: string) => (titulo ? `${titulo} | Lavras` : PADRAO.titulo);

/** Todas as paginas do site que tem endereco proprio (sem redirecionamentos e sites externos). */
export function rotas(): MetaRota[] {
  const lista: MetaRota[] = [{ caminho: "/", descricao: PADRAO.descricao, indexar: true }];
  for (const s of SECOES) {
    if (!REDIRECIONA[s.slug]) {
      lista.push({ caminho: s.slug, titulo: s.titulo, descricao: s.resumo ?? PADRAO.descricao, indexar: true });
    }
    for (const p of s.paginas) {
      if (REDIRECIONA[p.slug] || p.externo) continue;
      // Mesmos titulos que as paginas poem na aba (useTitulo).
      const titulo = p.slug === "/conexoes/sandbox" ? "Sandbox Lavras" : p.titulo;
      lista.push({ caminho: p.slug, titulo, descricao: p.resumo ?? s.resumo ?? PADRAO.descricao, indexar: PAGINAS_PRONTAS.includes(p.slug) });
    }
  }
  // Paginas das vocacoes (src/pages/Vocacao.tsx), fora do menu: abrem pelo painel da home.
  for (const [v, descricao] of Object.entries(VOCACOES_SEO)) {
    lista.push({ caminho: `/por-que-lavras/${v.toLowerCase()}`, titulo: `${v} em Lavras`, descricao, indexar: true });
  }
  // Revista digital (src/pages/Revista.tsx). Amostra: fora do Google ate a edicao completa.
  lista.push({
    caminho: "/revista",
    titulo: "Revista: a capital brasileira do futuro do alimento",
    descricao: "Folheie a revista de Lavras sobre o futuro do alimento.",
    indexar: false,
  });
  lista.push({ caminho: NOTICIAS.slug, titulo: NOTICIAS.titulo, descricao: PADRAO.descricao, indexar: false });
  lista.push({
    caminho: ATENDIMENTO.slug,
    titulo: ATENDIMENTO.titulo,
    descricao: "Lavras está pronta. O próximo passo é uma conversa com a equipe que acompanha quem quer investir na cidade.",
    indexar: true,
  });
  return lista;
}

export const metaDe = (caminho: string) => rotas().find((r) => r.caminho === caminho);

/**
 * Regras do _redirects (Cloudflare): enderecos antigos com 301 e o endereco
 * antigo de cada ferramenta levando ao site dela. /empreenda e 302 porque a
 * secao pode voltar a ter pagina de entrada.
 */
export function redirecionamentos(): { de: string; para: string; codigo: 301 | 302 }[] {
  const lista = Object.entries(REDIRECIONA).map(([de, para]) => ({ de, para, codigo: (de === "/empreenda" ? 302 : 301) as 301 | 302 }));
  for (const p of [...FERRAMENTAS, ...SECOES.flatMap((s) => s.paginas)]) {
    if (p.externo) lista.push({ de: p.slug, para: p.externo, codigo: 302 });
  }
  return lista;
}
