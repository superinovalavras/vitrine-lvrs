import MenuSite from "@/components/MenuSite";
import RodapeSimples from "@/components/RodapeSimples";
import HeroCidade from "@/components/invista/HeroCidade";
import Vocacoes from "@/components/invista/Vocacoes";
import Numeros from "@/components/invista/Numeros";
import Cidade from "@/components/invista/Cidade";
import Traga from "@/components/invista/Traga";
import OndeSeInstalar from "@/components/invista/OndeSeInstalar";
import Incentivos from "@/components/invista/Incentivos";
import { Agenda, FaixaObservatorio, FaixaRevista } from "@/components/invista/Faixas";
import Contato from "@/components/invista/Contato";
import { PORTAS_ORDEM, VOCACOES, type Porta, type Vocacao } from "@/data/invista";
import "@/styles/inicio.css";

/**
 * Home de lvrs.com.br na identidade v1 (maquete aprovada em 08/12/2026, em
 * sites/maquetes-identidade-lavras/v1): hero preso com a foto da cidade, tira
 * das vocacoes, palco Agro/Food/Tech/Turismo, numeros, a cidade e o convite
 * ao investidor. Abaixo, no mesmo visual, ficam os blocos que a home ja tinha
 * (decisao de 10/12/2026): onde se instalar, incentivos, Observatorio,
 * revista, agenda e contato. Os estilos v1 moram em src/styles/inicio.css.
 */

/** /?setor=agro abre a home no painel da vocacao (vem das abas do Pacto). */
function setorDaUrl(): Vocacao | null {
  const s = new URLSearchParams(window.location.search).get("setor");
  return VOCACOES.find((v) => v.id === s)?.id ?? null;
}

export default function Invista() {
  const setor = setorDaUrl();
  const porta = PORTAS_ORDEM.find((p) => p === setor) ?? null;
  return (
    <div className="lv v1-home" data-vertical="cidade">
      <a href="#conteudo" className="skip-to-content">Pular para o conteúdo</a>
      <MenuSite />
      <main id="conteudo">
        <HeroCidade />
        <Vocacoes inicial={setor} />
        <Numeros />
        <Cidade />
        <Traga />
        <OndeSeInstalar />
        <Incentivos />
        <FaixaObservatorio />
        <FaixaRevista />
        <Agenda />
        <Contato porta={porta as Porta | null} />
      </main>
      <RodapeSimples fontes />
    </div>
  );
}
