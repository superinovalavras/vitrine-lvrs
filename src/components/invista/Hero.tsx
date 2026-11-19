import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { FUNDO_HERO, HERO, PORTAS, PORTAS_ORDEM, type Porta } from "@/data/invista";

export default function Hero({ porta, escolher }: { porta: Porta | null; escolher: (p: Porta) => void }) {
  const { lang, L } = useLanguage();
  const [hover, setHover] = useState<Porta | null>(null);
  // Antes de escolher, passar o mouse numa porta mostra a foto dela.
  const fundo = porta ?? hover ?? "pacto";

  return (
    <header className="inv-hero">
      <div className="inv-fundos" aria-hidden="true">
        {(Object.keys(FUNDO_HERO) as (Porta | "pacto")[]).map((id) => (
          <div key={id} className={id === fundo ? "on" : ""} style={{ backgroundImage: `url(${FUNDO_HERO[id]})` }} />
        ))}
      </div>
      <svg className="inv-arcos" viewBox="0 0 760 760" aria-hidden="true">
        <circle cx="380" cy="380" r="370" /><circle cx="380" cy="380" r="300" />
        <circle cx="380" cy="380" r="230" /><circle cx="380" cy="380" r="160" />
      </svg>
      <div className="lv-wrap">
        <h1>{comEnfase(t(HERO.titulo, lang), t(HERO.enfase, lang))}</h1>
        <p className="lv-lead">{t(HERO.lead, lang)}</p>
        <div className="inv-pergunta">{t(HERO.pergunta, lang)}</div>
        <div className="inv-portas">
          {PORTAS_ORDEM.map((id) => {
            const p = PORTAS[id];
            return (
              <button
                key={id}
                type="button"
                className={`inv-porta${id === "sri" ? " inv-porta--sri" : ""}`}
                data-vertical={id}
                style={{ ["--c" as string]: "hsl(var(--accent))" }}
                aria-pressed={porta === id}
                onClick={() => escolher(id)}
                onMouseEnter={() => setHover(id)}
                onMouseLeave={() => setHover(null)}
              >
                <img src={p.logo} alt="" />
                <b>{t(p.rotulo, lang)}</b>
                <span>{t(p.resumo, lang)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
