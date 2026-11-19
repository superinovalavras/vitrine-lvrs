import { Link } from "react-router-dom";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";

export default function ChamadaIniciativas() {
  const { lang, L } = useLanguage();
  return (
    <section className="lv-sec escura">
      <div className="lv-wrap">
        <Reveal>
          <Link className="inv-faixa" to="/ecossistema/lvrs">
            <div>
              <span className="lv-tag">{L("Ecossistema LVRS+", "LVRS+ ecosystem")}</span>
              <h2 className="lv-h2">
                {comEnfase(L("Conheça nossas iniciativas.", "Meet our initiatives."), L("iniciativas", "initiatives"))}
              </h2>
              <p className="lv-lead">
                {L("Formação, dados, transparência e reconhecimento: o que a cidade já faz pela inovação.", "Training, data, transparency and recognition: what the city already does for innovation.")}
              </p>
            </div>
            <div className="inv-faixa-logos" aria-hidden="true">
              <span style={{ background: "#FCFDF4" }}><img src="/iniciativas/lavras-lab.png" alt="" /></span>
              <span style={{ background: "#05070A" }}><img src="/iniciativas/launch.png" alt="" /></span>
              <span style={{ background: "#0A2540" }}><img src="/iniciativas/observatorio.png" alt="" style={{ maxHeight: 70 }} /></span>
            </div>
            <span className="lv-btn">{L("Ver iniciativas →", "See initiatives →")}</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
