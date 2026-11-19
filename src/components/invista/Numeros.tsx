import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { t, type Language } from "@/i18n/translations";
import { localeDe } from "@/i18n/idiomas";
import { NUMEROS } from "@/data/invista";
import { semMovimento } from "./comum";

/**
 * Cada idioma escreve milhar e bilhao do seu jeito. O mandarim conta em
 * dezenas de milhar (万) e centenas de milhoes (亿), por isso a escala muda.
 */
const MIL: Record<Language, (n: string) => string> = {
  pt: (n) => `${n} mil`, en: (n) => `${n}k`, es: (n) => `${n} mil`, fr: (n) => `${n} k`, de: (n) => `${n} Tsd.`, zh: (n) => `${n}万`,
};
const BI: Record<Language, (n: string) => string> = {
  pt: (n) => `R$ ${n} bi`, en: (n) => `R$ ${n} bn`, es: (n) => `R$ ${n} mil M`, fr: (n) => `${n} Md R$`, de: (n) => `${n} Mrd. R$`, zh: (n) => `R$ ${n}亿`,
};

function formata(v: number, f: string, lang: Language) {
  const loc = localeDe(lang);
  const num = (x: number, casas = 0) => x.toLocaleString(loc, { minimumFractionDigits: casas, maximumFractionDigits: casas });
  if (f === "mil") return MIL[lang](lang === "zh" ? num(v / 10000, 1) : num(v / 1000));
  if (f === "bi") return BI[lang](lang === "zh" ? num(v * 10, 1) : num(v, 2));
  if (f === "idh") return v.toLocaleString(loc, { minimumFractionDigits: 3 });
  return Math.round(v).toLocaleString(loc);
}

function Contador({ valor, formato }: { valor: number; formato: string }) {
  const { lang, L } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.4);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    if (semMovimento()) return setK(1);
    const t0 = performance.now();
    let raf = 0;
    const passo = (t: number) => {
      const x = Math.min(1, (t - t0) / 1600);
      setK(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    // Garante o valor final mesmo se a aba ficar sem quadros (aba em segundo plano).
    const fim = window.setTimeout(() => setK(1), 1800);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(fim); };
  }, [isVisible]);
  return (
    <div ref={ref}>
      <b>{formata(valor * k, formato, lang)}</b>
    </div>
  );
}

export default function Numeros() {
  const { lang, L } = useLanguage();
  return (
    <section className="inv-numeros" aria-label={L("Lavras em números", "Lavras in numbers")}>
      <div className="lv-wrap inv-num-grid">
        {NUMEROS.map((n) => (
          <div key={n.legenda.pt} className="inv-num">
            <Contador valor={n.valor} formato={n.formato} />
            <span>{t(n.legenda, lang)}</span>
            <small>{n.fonte}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
