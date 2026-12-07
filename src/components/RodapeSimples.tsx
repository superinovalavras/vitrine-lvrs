import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { URL_GESTAO } from "@/data/verticais";
import { ATENDIMENTO, NOTICIAS, SECOES } from "@/data/menu";
import logoGoverno from "@/assets/logo-governo-lavras.svg";
import logoLvrs from "@/assets/logo-lvrs.svg";
import logoVale from "@/assets/logo-vale-ipes.svg";

/**
 * Rodape curto de todas as paginas (o mapa vem de data/menu.ts). O Pacto segue
 * com o Footer completo. As marcas LVRS+ e Vale dos Ipes so aparecem com
 * `comMarcas` (pagina LVRS+): o site e da cidade (19/11/2026).
 */
export default function RodapeSimples({ fontes, comMarcas }: { fontes?: boolean; comMarcas?: boolean }) {
  const { lang, L } = useLanguage();
  return (
    <footer className="lv-rodape">
      <div className="lv-wrap">
        {/* Ordem definida pelo Ramon: Prefeitura sempre primeiro. */}
        <div className="logos">
          <img src={logoGoverno} alt="Governo de Lavras" />
          {comMarcas && <img src={logoLvrs} alt="LVRS+" />}
          {comMarcas && <img src={logoVale} alt="Vale dos Ipês" />}
        </div>
        <nav aria-label={L("Rodapé", "Footer")}>
          <Link to="/">Início</Link>
          {SECOES.map((s) => <Link key={s.id} to={s.abre ?? s.slug}>{s.titulo}</Link>)}
          <Link to={NOTICIAS.slug}>{NOTICIAS.curto}</Link>
          <Link to={ATENDIMENTO.slug}>{ATENDIMENTO.curto}</Link>
          <a href={URL_GESTAO}>{L("Painel de gestão", "Management panel")}</a>
        </nav>
        {fontes && (
          <span>
            {L("Fontes", "Sources")}: IBGE, INEP, CAGED, SENATRAN,{" "}
            {L("Guia de Investimento de Lavras 2026–2040", "Lavras Investment Guide 2026–2040")}.
          </span>
        )}
      </div>
    </footer>
  );
}
