import type { CSSProperties } from "react";
import { Reveal, useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { Link } from "react-router-dom";
import { CIDADE, REVISTA } from "@/data/invista";
import { tx } from "./comum";

// De onde cada peca do mosaico parte antes de se encaixar (px e graus).
const ESPALHA = [[-60, 50, -4], [80, -40, 5], [50, 70, -6], [90, 30, 7], [-40, 80, 4], [70, 70, -5]];
const espalha = (i: number) =>
  ({ "--dx": `${ESPALHA[i][0]}px`, "--dy": `${ESPALHA[i][1]}px`, "--rot": `${ESPALHA[i][2]}deg`, "--atraso": `${i * 90}ms` }) as CSSProperties;

export default function Cidade() {
  const { lang, L } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.15);
  return (
    <section className="lv-sec inv-cidade">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">{L("A cidade inteira", "The whole city")}</span>
          <h2 className="lv-h2">
            {comEnfase(L("Uma economia que não depende de um setor só.", "An economy that doesn't rely on a single sector."), L("um setor só", "a single sector"))}
          </h2>
          <p className="lv-lead">
            {L("Agro, food e tech são as vocações que Lavras escolheu para crescer. Elas se apoiam numa cidade que já é polo regional de serviços, de ensino e de indústria.", "Agro, food and tech are the vocations Lavras chose to grow. They rest on a city that is already a regional hub for services, education and industry.")}
          </p>
        </Reveal>
        <div ref={ref} className={`inv-mosaico${isVisible ? " montado" : ""}`}>
          {CIDADE.map((c, i) => {
            const miolo = (
              <>
                <img src={c.foto} alt={t(c.alt, lang)} loading="lazy" />
                <div className="txt">
                  <h3>{t(c.titulo, lang)}</h3>
                  {c.valor && c.legenda && <p className="valor"><b>{tx(c.valor, lang)}</b>{t(c.legenda, lang)}</p>}
                  <p>{t(c.texto, lang)}</p>
                  {c.fonte && <small>{c.fonte}</small>}
                  {c.pagina && <span className="ir">{L("Conhecer", "Explore")} <span aria-hidden="true">→</span></span>}
                </div>
              </>
            );
            // Peca com pagina vira botao; as outras ganham pagina depois.
            return c.pagina ? (
              <Link key={c.id} to={c.pagina} className={`inv-peca p-${c.id} com-link`} style={espalha(i)}>{miolo}</Link>
            ) : (
              <article key={c.id} className={`inv-peca p-${c.id}`} style={espalha(i)}>{miolo}</article>
            );
          })}
          <div className="inv-peca p-cta" style={espalha(CIDADE.length)}>
            <div className="txt">
              <h3>{L("Seu setor não está aqui?", "Don't see your sector?")}</h3>
              <p>{L("Logística, varejo, construção, serviços: a gente apresenta a cidade para o seu negócio.", "Logistics, retail, construction, services: we'll introduce the city to your business.")}</p>
              <div className="acoes">
                <a className="ir" href="#contato">{L("Fale com a gente →", "Talk to us →")}</a>
                {REVISTA.url ? (
                  <a className="revista" href={REVISTA.url} target="_blank" rel="noopener noreferrer">{REVISTA.titulo} ↗</a>
                ) : (
                  <span className="revista breve">{REVISTA.titulo} · {L("em breve", "soon")}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
