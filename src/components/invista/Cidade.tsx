import { useCallback, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { t } from "@/i18n/translations";
import { CIDADE } from "@/data/invista";
import { tx } from "./comum";
import { useProgresso } from "./rolagem";

/**
 * "A cidade inteira trabalha junto" (maquete v1): tres fotos com o numero em
 * Anton na legenda. Turismo e qualidade de vida ja aparecem no painel de Turismo.
 */
const PECAS = ["polo", "univ", "ind"];

function Foto({ c, k }: { c: (typeof CIDADE)[number]; k: number }) {
  const { lang } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.15);
  const fig = useRef<HTMLElement>(null);
  useProgresso(fig, "passa", useCallback((p: number) => fig.current?.style.setProperty("--p", p.toFixed(4)), []));
  return (
    <div ref={ref} className={`cortina${isVisible ? " in" : ""}`} style={{ ["--d" as string]: `${k * 0.12}s` }}>
      <figure ref={fig}>
        <img src={c.foto} alt={t(c.alt, lang)} loading="lazy" />
        <figcaption>
          {c.valor && <b>{tx(c.valor, lang)}</b>}
          <span>{c.legenda ? `${t(c.legenda, lang)}. ` : ""}{t(c.texto, lang)}</span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Cidade() {
  const { L } = useLanguage();
  return (
    <section className="v1-cidade">
      <div className="v1-wrap">
        <h2 className="display">{L("A cidade inteira trabalha junto.", "The whole city works together.")}</h2>
        <div className="faixas">
          {CIDADE.filter((c) => PECAS.includes(c.id)).map((c, k) => <Foto key={c.id} c={c} k={k} />)}
        </div>
      </div>
    </section>
  );
}
