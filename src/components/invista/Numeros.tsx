import { useEffect, useState, type Ref } from "react";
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
  const { lang } = useLanguage();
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
    <b ref={ref as unknown as Ref<HTMLElement>}>{formata(valor * k, formato, lang)}</b>
  );
}

/** Lavras em numeros (maquete v1): tabela de 3 colunas em fundo verde, as linhas se desenham ao entrar. */
function Celula({ n, k }: { n: (typeof NUMEROS)[number]; k: number }) {
  const { lang } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.3);
  return (
    <div ref={ref} className={isVisible ? "in" : undefined} style={{ ["--d" as string]: `${k * 0.1}s` }}>
      <Contador valor={n.valor} formato={n.formato} />
      <span>{t(n.legenda, lang)}</span>
      <small>{n.fonte}</small>
    </div>
  );
}

export default function Numeros() {
  const { L } = useLanguage();
  return (
    <section className="v1-numeros">
      <div className="v1-wrap">
        <div className="cab">
          <h2 className="display">{L("Lavras em números.", "Lavras in numbers.")}</h2>
          <p>{L("Cidade média no Sul de Minas, com o peso de um polo regional.", "A mid-sized city in southern Minas Gerais with the weight of a regional hub.")}</p>
        </div>
        <div className="tabela">
          {NUMEROS.map((n, k) => <Celula key={n.legenda.pt} n={n} k={k} />)}
        </div>
      </div>
    </section>
  );
}
