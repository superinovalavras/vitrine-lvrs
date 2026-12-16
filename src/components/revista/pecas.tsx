import { useContext, type ReactNode } from "react";
import { Molde } from "./molde";

/** Pecas usadas para montar as paginas da revista. Estilos em src/styles/revista.css. */
export type Pagina = { id: string; titulo: string; miolo: ReactNode };
export type Cor = "agro" | "food" | "tech" | "turismo";

/**
 * Imagem das paginas. No molde escondido do livro ela nao baixa: o endereco
 * fica em data-src e o livro3d.ts o liga ao copiar a folha que vai aparecer.
 */
export function Imagem({ src, alt }: { src: string; alt: string }) {
  const molde = useContext(Molde);
  return <img loading="lazy" {...(molde ? { "data-src": src } : { src })} alt={alt} draggable={false} />;
}

export function Foto({ src, alt, legenda, className = "" }: { src: string; alt: string; legenda?: string; className?: string }) {
  return (
    <figure className={`rv-foto ${className}`}>
      <Imagem src={`/revista/${src}.webp`} alt={alt} />
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

export const Lista = ({ itens }: { itens: ReactNode[] }) => (
  <ul className="rv-lista">{itens.map((i, n) => <li key={n}>{i}</li>)}</ul>
);

/** Pagina inteira de foto. */
export const FotoCheia = (p: { src: string; alt: string; legenda?: string }) => (
  <div className="rv-cheia"><Foto {...p} /></div>
);

/** Pagina da direita que abre o capitulo, em cor cheia, ao lado de uma foto inteira. */
export function Abre({ n, titulo, cor, lead, children }: { n: string; titulo: string; cor: Cor; lead?: string; children?: ReactNode }) {
  return (
    <div className={`rv-miolo rv-pilha rv-abre rv-fundo-${cor}`}>
      <span className="rv-grande-num" aria-hidden="true">{n}</span>
      <h2>{titulo}</h2>
      {lead && <p className="rv-lead menor">{lead}</p>}
      {children && <div className="rv-cols empurra">{children}</div>}
    </div>
  );
}

/** Numeros grandes, em duas colunas. */
export const Numeros = ({ itens }: { itens: [string, ReactNode][] }) => (
  <dl className="rv-numeros">{itens.map(([v, r]) => <div key={v}><dt>{v}</dt><dd>{r}</dd></div>)}</dl>
);

/** Tabela de duas colunas: o que e, quanto e. */
export const Ficha = ({ itens }: { itens: [ReactNode, ReactNode][] }) => (
  <dl className="rv-ficha">{itens.map(([r, v], n) => <div key={n}><dt>{r}</dt><dd>{v}</dd></div>)}</dl>
);

/** Barras proporcionais (0 a 100). */
export const Barras = ({ itens }: { itens: [string, number, string][] }) => (
  <dl className="rv-barras">
    {itens.map(([r, v, t]) => (
      <div key={r}><dt>{r}</dt><dd>{t}</dd><i aria-hidden="true" style={{ width: `${v}%` }} /></div>
    ))}
  </dl>
);

/** Texto com titulo, para listas de fatores, projetos, missoes. */
export const Topicos = ({ itens, className = "" }: { itens: [string, ReactNode][]; className?: string }) => (
  <ul className={`rv-topicos ${className}`}>{itens.map(([t, x]) => <li key={t}><h4>{t}</h4><p>{x}</p></li>)}</ul>
);

/** Dado que ainda precisa ser conferido na fonte (PENDENCIAS.md). Nao pode sobrar nenhum na publicacao. */
export const Conferir = ({ children }: { children: ReactNode }) => (
  <mark className="rv-conferir" title="Conferir antes de publicar">{children}</mark>
);
