import type { Bloco, Pagina } from "./paginas";

const html = (t: string) => ({ dangerouslySetInnerHTML: { __html: t } }); // texto proprio, de conteudo.json

function Trecho([tipo, valor]: Bloco, i: number) {
  if (typeof valor !== "string") return <ul key={i} className={tipo}>{valor.map((v, n) => <li key={n} {...html(v.replace(/^• /, ""))} />)}</ul>;
  if (tipo === "t") return <h2 key={i} {...html(valor)} />;
  if (tipo === "h") return <h3 key={i} {...html(valor)} />;
  if (tipo === "q") return <blockquote key={i} {...html(valor)} />;
  return <p key={i} {...html(valor)} />;
}

/** "Ler texto": o conteudo da pagina em letra grande e texto corrido. */
export function Leitura({ pagina, numero }: { pagina: Pagina; numero: number }) {
  return (
    <article className="rv-texto" aria-label={`Página ${numero}: ${pagina.titulo}`}>
      {pagina.blocos?.map(Trecho)}
      {pagina.sumario && <ul className="s">{pagina.sumario.map(([t, alvo]) => <li key={t}><button type="button" data-pagina={alvo}>{t}</button></li>)}</ul>}
      {pagina.fotos?.map((f) => <p key={f} className="legenda">Foto: {f}</p>)}
      {!pagina.blocos && !pagina.fotos && <p className="legenda">Esta página não tem texto.</p>}
    </article>
  );
}
