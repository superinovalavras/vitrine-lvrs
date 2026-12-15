import type { Pagina } from "./paginas";

/** Uma folha A4 da revista, com o numero no pe (a capa e a contracapa nao levam). */
export function Folha({ pagina, numero }: { pagina: Pagina; numero: number }) {
  const semNumero = pagina.id === "capa" || pagina.id === "contracapa";
  return (
    <article className={`rv-folha ${numero % 2 ? "impar" : "par"}`} aria-label={`Página ${numero}: ${pagina.titulo}`}>
      {pagina.miolo}
      {!semNumero && <span className="rv-pe" aria-hidden="true">{numero}</span>}
    </article>
  );
}
