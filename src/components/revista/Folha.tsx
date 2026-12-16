import { arquivo, type Pagina } from "./paginas";

/**
 * Uma folha A4 da revista, para o molde escondido do livro. As imagens nao
 * baixam aqui: o endereco fica em data-src e o livro3d.ts o liga ao copiar a
 * folha que vai aparecer.
 */
export function Folha({ pagina, numero }: { pagina: Pagina; numero: number }) {
  return (
    <article className="rv-folha" aria-label={`Página ${numero}: ${pagina.titulo}`}>
      <img data-src={arquivo("folha", numero)} alt={pagina.titulo} draggable={false} />
      <img data-nitida={arquivo("fundo", numero)} alt="" draggable={false} />
      {!pagina.semTexto && <img data-nitida={arquivo("texto", numero)} alt="" draggable={false} />}
      {pagina.sumario?.map(([titulo, alvo, topo]) => (
        <button key={titulo} type="button" className="rv-linha" data-pagina={alvo} style={{ top: `${topo}%` }} aria-label={`${titulo}, página ${alvo}`} />
      ))}
    </article>
  );
}
