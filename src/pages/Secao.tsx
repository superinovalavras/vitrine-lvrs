import type { CSSProperties } from "react";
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
          {secao.resumo && <p className="lv-lead">{secao.resumo}</p>}
        </div>
      </header>
      <section className="lv-wrap sec-portas">
        {secao.paginas.map((p, i) => <Porta key={p.slug} pagina={p} ordem={i} />)}
      </section>
    </Pagina>
  );
}

/**
 * Card de uma pagina da secao. Com logo e cor (as marcas do Ecossistema), o
 * card veste a marca: faixa com o logo, brilho e borda na cor dela. Sem, usa
 * a cor de destaque do site. Pagina que e outro site abre em nova aba.
 */
function Porta({ pagina: p, ordem }: { pagina: PaginaMenu; ordem: number }) {
  const estilo = { "--c": p.cor ?? "hsl(var(--accent))", animationDelay: `${ordem * 90}ms` } as CSSProperties;
  const miolo = (
    <>
      <div className="sec-porta-marca">
        {p.logo ? <img src={p.logo} alt="" loading="lazy" /> : <span className="sec-porta-sigla">{p.titulo}</span>}
      </div>
      <div className="sec-porta-txt">
        <h2>{p.titulo}</h2>
        {p.resumo && <p>{p.resumo}</p>}
        <span className="ir">
          {p.externo ? <>Ir para o site <span aria-hidden="true">↗</span></> : <>Conhecer <span aria-hidden="true">→</span></>}
        </span>
      </div>
    </>
  );
  return p.externo ? (
    <a href={p.externo} target="_blank" rel="noopener noreferrer" className="sec-porta" style={estilo} aria-label={`${p.titulo} (abre o site em nova aba)`}>
      {miolo}
    </a>
  ) : (
    <Link to={p.slug} className="sec-porta" style={estilo}>{miolo}</Link>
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
