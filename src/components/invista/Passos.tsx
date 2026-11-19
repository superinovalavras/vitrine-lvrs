import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { PASSOS } from "@/data/invista";

export default function Passos() {
  const { lang, L } = useLanguage();
  const lista = useRef<HTMLDivElement>(null);
  const [progresso, setProgresso] = useState(0);
  const [acesos, setAcesos] = useState(0);

  useEffect(() => {
    const atualiza = () => {
      const el = lista.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), meio = window.innerHeight * 0.6;
      setProgresso(Math.max(0, Math.min(1, (meio - r.top) / r.height)));
      setAcesos([...el.querySelectorAll(".inv-passo")].filter((p) => p.getBoundingClientRect().top < meio).length);
    };
    window.addEventListener("scroll", atualiza, { passive: true });
    atualiza();
    return () => window.removeEventListener("scroll", atualiza);
  }, []);

  return (
    <section className="lv-sec">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">Soft landing</span>
          <h2 className="lv-h2">
            {comEnfase(L("Do primeiro contato à operação.", "From first contact to operation."), L("operação", "operation"))}
          </h2>
          <p className="lv-lead">
            {L("A Prefeitura acompanha a empresa em toda a jornada, com um ponto único de entrada e respostas coordenadas entre as secretarias.", "City Hall supports the company throughout the journey, with a single point of entry and coordinated answers across departments.")}
          </p>
        </Reveal>
        <div className="inv-passos" ref={lista}>
          <div className="trilho" />
          <div className="cheio" style={{ transform: `scaleY(${progresso})` }} />
          {PASSOS.map((p, i) => (
            <div key={p.titulo.pt} className={`inv-passo${i < acesos ? " on" : ""}`} data-n={i + 1}>
              <h3>{t(p.titulo, lang)}</h3>
              <p>{t(p.texto, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
