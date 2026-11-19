import Pagina from "@/components/Pagina";
import SetorSRI from "@/components/SetorSRI";

/**
 * /ecossistema/sri — o Sistema Regional de Inovacao do Sul de Minas. Ate
 * 19/11/2026 era a porta "Sul de Minas" da home; o conteudo veio de la como
 * estava, na identidade do SRI.
 */
export default function Sri() {
  return (
    <Pagina titulo="SRI Sul de Minas" vertical="sri">
      <section className="lv-sec" style={{ paddingTop: 120 }}>
        <div className="lv-wrap">
          <SetorSRI />
        </div>
      </section>
    </Pagina>
  );
}
