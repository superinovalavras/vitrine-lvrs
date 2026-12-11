import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { INCENTIVOS } from "@/data/invista";

export default function Incentivos() {
  const { lang, L } = useLanguage();
  return (
    <section className="lv-sec inv-incentivos">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">{L("Incentivos", "Incentives")}</span>
          <h2 className="lv-h2">
            {comEnfase(L("Um governo que facilita, não só regula.", "A government that facilitates, not just regulates."), L("facilita", "facilitates"))}
          </h2>
          <p className="lv-lead">
            {L("A Lei de Inovação regulamenta o Sistema Municipal de Inovação.", "The Innovation Law regulates the Municipal Innovation System.")}
          </p>
        </Reveal>
        <div className="inv-inc-grid">
          {INCENTIVOS.map((c) => (
            <div key={c.titulo.pt} className={`inv-inc ${c.nivel.pt === "MUNICIPAL" ? "municipal" : "inovacao"}`}>
              <span className="n">{t(c.nivel, lang)}</span>
              <h3>{t(c.titulo, lang)}</h3>
              <p>{t(c.texto, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
