import { Link } from "react-router-dom";
import Pagina from "@/components/Pagina";

/**
 * Endereco que nao existe: com menu e rodape, para a pessoa seguir navegando.
 * O noindex vem de CabecalhoDaRota (rota fora de src/data/seo.ts).
 */
const NotFound = () => (
  <Pagina titulo="Página não encontrada">
    <header className="ini-topo">
      <div className="lv-wrap">
        <span className="lv-tag">Página não encontrada</span>
        <h1>Esse endereço não existe por aqui.</h1>
        <p className="lv-lead">Pode ter sido um link antigo ou um erro de digitação.</p>
      </div>
    </header>
    <section className="lv-wrap obra">
      <Link className="lv-btn" to="/">
        Voltar para o início <span aria-hidden="true">→</span>
      </Link>
    </section>
  </Pagina>
);

export default NotFound;
