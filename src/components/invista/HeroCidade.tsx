import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { t } from "@/i18n/translations";
import { HERO } from "@/data/invista";
import { liso, useProgresso } from "./rolagem";

/**
 * Hero da maquete v1: preso na tela, a foto da cidade comeca a direita e cresce
 * para a esquerda ate ficar atras do titulo. O texto existe em duas camadas
 * (verde sobre o creme, creme sobre a foto) e o corte acompanha a borda da foto.
 * Depois vem a tira com os blocos das quatro vocacoes.
 */
function Texto({ claro }: { claro?: boolean }) {
  const { lang } = useLanguage();
  const linhas = t(HERO.linhas, lang).split("|");
  const Titulo = claro ? "p" : "h1";
  const extra = claro ? { tabIndex: -1 } : {};
  return (
    <div className={`texto ${claro ? "claro" : "escuro"}`} aria-hidden={claro || undefined}>
      <Titulo className="display h1">
        {linhas.map((l, i) => (
          <span key={i} className="linha"><span className={i >= linhas.length - 2 ? "cor" : undefined} style={{ ["--i" as string]: i }}>{l}</span></span>
        ))}
      </Titulo>
      <p className="sobe" style={{ ["--d" as string]: ".45s" }}>{t(HERO.lead, lang)}</p>
      <div className="acoes sobe" style={{ ["--d" as string]: ".6s" }}>
        <a className="botao" href="#invista" {...extra}>
          {t(HERO.investir, lang)}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </a>
        <a className="botao vazado" href="#porque" {...extra}>{t(HERO.conhecer, lang)}</a>
      </div>
    </div>
  );
}

export default function HeroCidade() {
  const { lang } = useLanguage();
  const hero = useRef<HTMLElement>(null);
  const tira = useRef<HTMLDivElement>(null);
  const [entrou, setEntrou] = useState(false);
  useEffect(() => { const r = window.setTimeout(() => setEntrou(true), 30); return () => window.clearTimeout(r); }, []);

  useProgresso(hero, "preso", useCallback((p: number) => {
    const e = liso(Math.min(1, p / 0.8));
    hero.current?.style.setProperty("--x", (62 * (1 - e)).toFixed(2));
    hero.current?.style.setProperty("--e", e.toFixed(3));
  }, []));
  useProgresso(tira, "passa", useCallback((p: number) => tira.current?.style.setProperty("--p", p.toFixed(4)), []));

  const blocos = ["agro", "food", "tech", "turismo", "escura"] as const;
  const nomes = { agro: "Agro", food: "Food", tech: "Tech", turismo: "Turismo", escura: "Lavras" };
  return (
    <>
      <section className={`v1-hero${entrou ? " in" : ""}`} ref={hero}>
        <div className="palco-hero">
          <div className="v1-wrap">
            <figure className="cidade-foto">
              <img src="/inicio/aerea.webp" srcSet="/inicio/aerea-900.webp 900w, /inicio/aerea.webp 1800w" sizes="(max-width: 860px) 100vw, 1320px" alt={t(HERO.alt, lang)} {...{ fetchpriority: "high" }} />
              <span className="v1-marca">Lavras</span>
              <figcaption>{t(HERO.legenda, lang)}</figcaption>
            </figure>
            <Texto />
            <Texto claro />
          </div>
        </div>
      </section>
      <div className="v1-tira" ref={tira} aria-hidden="true">
        {[0, 1].map((k) => blocos.map((b) => <span key={`${k}${b}`} className={`v1-marca ${b}`}>{nomes[b]}</span>))}
      </div>
    </>
  );
}
