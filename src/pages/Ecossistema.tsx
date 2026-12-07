import Pagina from "@/components/Pagina";
import SetorSRI from "@/components/SetorSRI";
import { Porta } from "@/pages/Secao";
import { ConteudoVale } from "@/pages/ValeDosIpes";
import { PactoEmbutido } from "@/pages/Pacto";
import { SECOES } from "@/data/menu";

/**
 * /ecossistema numa pagina so (04/12/2026, pedido do Ramon): os 3 cards no
 * topo e, rolando, o Vale dos Ipes, o Pacto e o SRI, cada um na sua cor.
 * Os cards e o menu levam a ancora de cada parte; os enderecos antigos
 * (/ecossistema/vale-dos-ipes, /ecossistema/lvrs, /ecossistema/sri) tambem.
 */

const ANCORA: Record<string, string> = {
  "/ecossistema/vale-dos-ipes": "vale-dos-ipes",
  "/ecossistema/lvrs": "lvrs",
  "/ecossistema/sri": "sri",
};

export default function Ecossistema() {
  const secao = SECOES.find((s) => s.id === "ecossistema")!;
  return (
    <Pagina titulo="Ecossistema">
      <header className="ini-topo">
        <div className="lv-wrap">
          <span className="lv-tag">Lavras</span>
          <h1>{secao.titulo}</h1>
          {secao.resumo && <p className="lv-lead">{secao.resumo}</p>}
        </div>
      </header>
      <section className="lv-wrap sec-portas eco-portas">
        {secao.paginas.map((p, i) => (
          <Porta key={p.slug} pagina={{ ...p, slug: `/ecossistema#${ANCORA[p.slug] ?? ""}` }} ordem={i} />
        ))}
      </section>

      <div id="vale-dos-ipes" className="lv eco-parte" data-vertical="vale">
        <ConteudoVale />
      </div>

      <div id="lvrs" className="eco-parte">
        <PactoEmbutido />
      </div>

      <div id="sri" className="lv eco-parte eco-sri" data-vertical="sri">
        <div className="lv-wrap">
          <SetorSRI />
        </div>
      </div>
    </Pagina>
  );
}
