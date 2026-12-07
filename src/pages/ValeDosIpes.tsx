import { Link } from "react-router-dom";
import Pagina from "@/components/Pagina";
import MilestonesSection from "@/components/MilestonesSection";
import MapaAtores from "@/components/MapaAtores";

/**
 * /ecossistema/vale-dos-ipes — fase 3 (estrutura/fase-3.md), na identidade do
 * Vale dos Ipes (marcas/vale-dos-ipes/IDENTIDADE.md): laranja, roxo e verde.
 *
 * Blocos: o que e · linha do tempo · mapa dos atores · Sistema Municipal.
 * O mapa (MapaAtores) le src/data/mapaAtores.ts. Depois da fase A, quem se
 * cadastrar no Sistema Municipal pode ser escolhido no admin para aparecer
 * nele (com consentimento LGPD).
 */

/** O conteudo, para a pagina do Ecossistema (04/12/2026: tudo numa pagina so). */
export function ConteudoVale() {
  return (
    <>
      <header className="vdi-topo">
        <span className="vdi-fio vdi-fio--l" aria-hidden="true" />
        <span className="vdi-fio vdi-fio--r" aria-hidden="true" />
        <span className="vdi-fio vdi-fio--v" aria-hidden="true" />
        <div className="lv-wrap vdi-topo-grid">
          <div>
            <span className="lv-tag">Vale dos Ipês</span>
            <h1>O ecossistema de inovação de Lavras.</h1>
            <p className="lv-lead">
              O Vale dos Ipês é a rede de quem inova em Lavras: universidades, centros de pesquisa, empresas,
              startups, comunidades e poder público. Não pertence a uma pessoa nem a uma empresa. É de todo
              mundo que faz a inovação acontecer na cidade.
            </p>
            <p className="vdi-sub">O nome nasceu em 2014. A história começa em 1873.</p>
            <nav className="vdi-atalhos" aria-label="Nesta página">
              <a href="#milestones">Linha do tempo</a>
              <a href="#mapa">Mapa</a>
              <a href="#sistema-municipal">Sistema Municipal</a>
            </nav>
          </div>
          <img className="vdi-logo" src="/marca/vale-dos-ipes-branco.webp" alt="Vale dos Ipês" />
        </div>
      </header>

      <MilestonesSection />

      <section id="mapa" className="lv-sec vdi-mapa">
        <div className="lv-wrap">
          <span className="lv-tag">Mapa</span>
          <h2 className="lv-h2">Onde a inovação acontece.</h2>
          <p className="lv-lead">
            Universidades, incubadoras, hubs, agências e centros de pesquisa: os lugares do Vale dos Ipês na cidade. Toque num local para ver quem funciona ali.
          </p>
          <MapaAtores />
        </div>
      </section>

      <section id="sistema-municipal" className="lv-sec vdi-sistema">
        <div className="lv-wrap vdi-sistema-grid">
          <div>
            <span className="lv-tag">Sistema Municipal de Inovação</span>
            <h2 className="lv-h2">Quem faz parte do ecossistema, oficialmente.</h2>
            <p>
              O Sistema Municipal de Ciência, Tecnologia, Inovação, Empreendedorismo e Ensino Superior existe desde
              2011. Ele reconhece quem faz parte do ecossistema de Lavras e organiza como a cidade apoia a
              inovação. Em 2024 ganhou o Prêmio de Inovação de Lavras e um novo Conselho de Inovação, o COCITIEIS,
              regulamentado por decreto em setembro de 2026.
            </p>
            <p>
              Quem se cadastra como membro passa a fazer parte da rede e pode aparecer no mapa do Vale dos Ipês.
            </p>
          </div>
          <div className="vdi-cadastro">
            <span className="vdi-cadastro-selo">Em breve</span>
            <h3>Cadastro no Sistema Municipal</h3>
            <p>Instituições, empresas, startups e comunidades de Lavras.</p>
            <span className="lv-btn vdi-btn-off" aria-disabled="true">Cadastrar</span>
            <Link to="/ecossistema/lvrs#governanca" className="vdi-link">
              Ver a governança do Pacto <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ValeDosIpes() {
  return (
    <Pagina titulo="Vale dos Ipês" vertical="vale">
      <ConteudoVale />
    </Pagina>
  );
}
