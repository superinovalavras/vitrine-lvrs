import Pagina from "@/components/Pagina";
import Contato from "@/components/invista/Contato";
import { ATENDIMENTO } from "@/data/menu";

/**
 * /atendimento — por enquanto, o mesmo formulario que ja estava no fim da
 * home. Na fase 7 ganha envio pelo proprio site, aviso de LGPD e o WhatsApp
 * da Secretaria.
 */
export default function Atendimento() {
  return (
    <Pagina titulo={ATENDIMENTO.titulo}>
      <header className="ini-topo">
        <div className="lv-wrap">
          <span className="lv-tag">Lavras</span>
          <h1>{ATENDIMENTO.titulo}</h1>
        </div>
      </header>
      <Contato porta={null} />
    </Pagina>
  );
}
