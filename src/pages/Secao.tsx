import { Link } from "react-router-dom";
import Pagina from "@/components/Pagina";
import type { PaginaMenu, Secao as TSecao } from "@/data/menu";

/**
 * Pagina de entrada de uma secao (ex.: /conexoes): o titulo e as portas para
 * as paginas dela. O texto de abertura de cada secao vem na fase da secao.
 */
export default function Secao({ secao }: { secao: TSecao }) {
  return (
    <Pagina titulo={secao.titulo}>
      <header className="ini-topo">
        <div className="lv-wrap">
          <span className="lv-tag">Lavras</span>
          <h1>{secao.titulo}</h1>
        </div>
      </header>
      <section className="lv-wrap obra-portas">
        {secao.paginas.map((p) => (
          <Link key={p.slug} to={p.slug} className="obra-porta">
            <h2>{p.titulo}</h2>
            {p.resumo && <p>{p.resumo}</p>}
            <span className="ir">Abrir <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </section>
    </Pagina>
  );
}

/** Pagina ainda vazia: titulo, aviso de obra e, se houver, o site atual do assunto. */
export function EmObra({ secao, pagina }: { secao?: TSecao; pagina: Pick<PaginaMenu, "titulo" | "resumo" | "siteAtual"> }) {
  const irmas = secao?.paginas.filter((p) => p.titulo !== pagina.titulo) ?? [];
  return (
    <Pagina titulo={pagina.titulo}>
      <header className="ini-topo">
        <div className="lv-wrap">
          {secao ? <Link className="lv-tag" to={secao.slug}>{secao.titulo}</Link> : <span className="lv-tag">Lavras</span>}
          <h1>{pagina.titulo}</h1>
          {pagina.resumo && <p className="lv-lead">{pagina.resumo}</p>}
        </div>
      </header>
      <section className="lv-wrap obra">
        <p className="obra-aviso">Página em construção.</p>
        {pagina.siteAtual && (
          <a className="lv-btn" href={pagina.siteAtual}>
            Ver o site atual <span aria-hidden="true">↗</span>
          </a>
        )}
        {irmas.length > 0 && (
          <nav className="ini-indice" aria-label={`Outras páginas de ${secao!.titulo}`}>
            {irmas.map((p) => <Link key={p.slug} to={p.slug}>{p.titulo}</Link>)}
          </nav>
        )}
      </section>
    </Pagina>
  );
}
