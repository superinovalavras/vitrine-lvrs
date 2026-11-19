import { useState } from "react";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { ONDE } from "@/data/invista";

export default function OndeSeInstalar() {
  const { lang, L } = useLanguage();
  const [aberta, setAberta] = useState(0);
  return (
    <section className="lv-sec">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">{L("Onde se instalar", "Where to set up")}</span>
          <h2 className="lv-h2">
            {comEnfase(L("Lugar para crescer dentro da cidade.", "Room to grow within the city."), L("crescer", "grow"))}
          </h2>
          <p className="lv-lead">
            {L("Áreas industriais, parque tecnológico e a infraestrutura de uma cidade média bem servida.", "Industrial areas, a technology park and the infrastructure of a well-served mid-sized city.")}
          </p>
        </Reveal>
        <div className="inv-onde">
          {ONDE.map((o, i) => {
            const comum = {
              className: `inv-aba-onde${i === aberta ? " aberta" : ""}`,
              style: { backgroundImage: `url(${o.foto})` },
              onMouseEnter: () => setAberta(i),
              onFocus: () => setAberta(i),
            };
            const miolo = (
              <div>
                <span className="n">0{i + 1}</span>
                <h3>{t(o.titulo, lang)}</h3>
                <p>{t(o.texto, lang)}</p>
                {o.link && <span className="ir">{t(o.link.rotulo, lang)} <span aria-hidden="true">↗</span></span>}
              </div>
            );
            // Painel com link: no celular o primeiro toque abre, o segundo leva ao site.
            return o.link ? (
              <a
                key={o.titulo.pt}
                {...comum}
                href={o.link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (i !== aberta) { e.preventDefault(); setAberta(i); }
                }}
              >
                {miolo}
              </a>
            ) : (
              <button key={o.titulo.pt} type="button" {...comum} aria-expanded={i === aberta} onClick={() => setAberta(i)}>
                {miolo}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
