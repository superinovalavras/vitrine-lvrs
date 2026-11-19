import type { MouseEvent } from "react";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { INCENTIVOS } from "@/data/invista";
import { semMovimento } from "./comum";

function inclina(e: MouseEvent<HTMLDivElement>) {
  if (semMovimento()) return;
  const c = e.currentTarget, r = c.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
}

export default function Incentivos() {
  const { lang, L } = useLanguage();
  return (
    <section className="lv-sec escura">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">{L("Incentivos", "Incentives")}</span>
          <h2 className="lv-h2">
            {comEnfase(L("Um governo que facilita, não só regula.", "A government that facilitates, not just regulates."), L("facilita", "facilitates"))}
          </h2>
          <p className="lv-lead">
            {L("Lei Municipal de Desenvolvimento Econômico (2023) e marco legal do ecossistema de inovação (2025), somados aos programas do Estado de Minas Gerais.", "The Municipal Economic Development Law (2023) and the innovation ecosystem legal framework (2025), plus the State of Minas Gerais programs.")}
          </p>
        </Reveal>
        <div className="inv-inc-grid">
          {INCENTIVOS.map((c) => (
            <div key={c.titulo.pt} className="inv-inc" onMouseMove={inclina} onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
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
