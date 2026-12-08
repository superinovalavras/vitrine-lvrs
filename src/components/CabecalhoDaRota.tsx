import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PADRAO, SITE, metaDe, tituloCompleto } from "@/data/seo";

/** Cria ou atualiza uma tag do <head> (meta ou link). */
function tag(seletor: string, criar: () => HTMLElement, atributo: string, valor: string | null) {
  let el = document.head.querySelector<HTMLElement>(seletor);
  if (valor === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = criar();
    document.head.appendChild(el);
  }
  el.setAttribute(atributo, valor);
}

const meta = (chave: "name" | "property", nome: string) => () => {
  const m = document.createElement("meta");
  m.setAttribute(chave, nome);
  return m;
};

/**
 * Acerta as tags de busca e de compartilhamento a cada troca de pagina:
 * canonical, descricao, Open Graph e noindex das paginas em construcao e do
 * 404. O titulo da aba fica com cada pagina (useTitulo). No build, as mesmas
 * tags saem gravadas no HTML de cada pagina (vite.config.ts).
 */
export default function CabecalhoDaRota() {
  const { pathname } = useLocation();
  useEffect(() => {
    const caminho = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    // Item da Vitrine VDI: pagina valida que nao esta no menu.
    const dados = metaDe(caminho) ?? (caminho.startsWith("/conexoes/vitrine-vdi/") ? { titulo: undefined, descricao: PADRAO.descricao, indexar: true } : undefined);
    const url = `${SITE}${caminho === "/" ? "/" : caminho}`;
    const descricao = dados?.descricao ?? PADRAO.descricao;

    tag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", dados ? url : null);
    tag('meta[name="description"]', meta("name", "description"), "content", descricao);
    tag('meta[property="og:url"]', meta("property", "og:url"), "content", url);
    tag('meta[property="og:title"]', meta("property", "og:title"), "content", tituloCompleto(dados?.titulo));
    tag('meta[property="og:description"]', meta("property", "og:description"), "content", descricao);
    // Sem dados: 404. Com indexar false: pagina em construcao.
    tag('meta[name="robots"]', meta("name", "robots"), "content", dados?.indexar ? null : "noindex");
  }, [pathname]);
  return null;
}
