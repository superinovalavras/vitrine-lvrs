import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { RevistaAbre } from "@/components/revista/RevistaAbre";
import { REVISTA } from "@/data/invista";
import { EVENTOS } from "@/data/agenda";
import { localeDe } from "@/i18n/idiomas";

/**
 * Faixas do fim da home (19/11/2026), nesta ordem: Observatorio, revista,
 * agenda. Depois vem o contato.
 */

function Faixa({ tag, titulo, enfase, texto, botao, href, externo, visual, tema }: {
  tag: string; titulo: string; enfase: string; texto: string; botao: string;
  href?: string; externo?: boolean; visual: ReactNode;
  /** Classe extra que veste a faixa inteira com a identidade do programa. */
  tema?: string;
}) {
  const classe = `inv-faixa${tema ? ` ${tema}` : ""}`;
  const miolo = (
    <>
      <div>
        <span className="lv-tag">{tag}</span>
        <h2 className="lv-h2">{comEnfase(titulo, enfase)}</h2>
        <p className="lv-lead">{texto}</p>
      </div>
      <div className="inv-faixa-visual" aria-hidden="true">{visual}</div>
      <span className={`lv-btn${href ? "" : " breve"}`}>{botao}</span>
    </>
  );
  if (!href) return <div className={classe}>{miolo}</div>;
  return externo ? (
    <a className={classe} href={href} target="_blank" rel="noopener noreferrer">{miolo}</a>
  ) : (
    <Link className={classe} to={href}>{miolo}</Link>
  );
}

export function FaixaObservatorio() {
  const { L } = useLanguage();
  return (
    <section className="lv-sec escura">
      <div className="lv-wrap">
        <Reveal>
          <Faixa
            tag="Observatório VDI"
            titulo={L("Dados para decidir onde investir.", "Data to decide where to invest.")}
            enfase={L("decidir", "decide")}
            texto={L(
              "Um painel para cruzar dados e encontrar informações detalhadas sobre Lavras, que apoia a tomada de decisão de empresas grandes e pequenas.",
              "A dashboard to cross-reference data and find detailed information about Lavras, supporting decisions by companies large and small.",
            )}
            botao={L("Conhecer o Observatório →", "Explore the Observatory →")}
            href="/por-que-lavras/observatorio"
            // A faixa inteira veste o Observatorio (tema de verticais.ts): azul-marinho,
            // verde de destaque e a logo grande.
            tema="inv-faixa--obs"
            visual={<img className="obs-logo" src="/iniciativas/observatorio.png" alt="" />}
          />
        </Reveal>
      </div>
    </section>
  );
}

/** A faixa da revista, na home e em Noticias: a revista abre com a rolagem. */
export function CartaoRevista() {
  const { L } = useLanguage();
  return (
    <Faixa
      tag={L("Revista da cidade · Edição 2026", "City magazine · 2026 edition")}
      titulo={L("Conheça a revista da cidade.", "Read the city magazine.")}
      enfase={L("revista", "magazine")}
      texto={L("Esta é a primeira edição, de 2026.", "This is the first edition, from 2026.")}
      botao={REVISTA.url ? L("Ler a edição 2026 ↗", "Read the 2026 edition ↗") : L("Em breve", "Coming soon")}
      href={REVISTA.url || undefined}
      externo
      visual={<RevistaAbre />}
    />
  );
}

export function FaixaRevista() {
  return (
    <section className="lv-sec">
      <div className="lv-wrap">
        <Reveal><CartaoRevista /></Reveal>
      </div>
    </section>
  );
}

export function Agenda() {
  const { lang, L } = useLanguage();
  const hoje = new Date().toISOString().slice(0, 10);
  const proximos = EVENTOS.filter((e) => e.data >= hoje).sort((a, b) => a.data.localeCompare(b.data)).slice(0, 4);
  const dia = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString(localeDe(lang), { day: "2-digit", month: "short" });
  return (
    <section className="lv-sec escura">
      <div className="lv-wrap">
        <Reveal>
          <span className="lv-tag">{L("Agenda", "Calendar")}</span>
          <h2 className="lv-h2">{comEnfase(L("Próximos eventos.", "Upcoming events."), L("eventos", "events"))}</h2>
        </Reveal>
        {proximos.length ? (
          <ul className="inv-agenda">
            {proximos.map((e) => (
              <li key={`${e.data}-${e.titulo}`}>
                <b>{dia(e.data)}</b>
                <span>{e.link ? <a href={e.link}>{e.titulo}</a> : e.titulo}{e.local && <small>{e.local}</small>}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="obra-aviso">{L("Nenhum evento na agenda por enquanto.", "No events scheduled yet.")}</p>
        )}
        <Link className="inv-agenda-mais" to="/noticias">{L("Notícias →", "News →")}</Link>
      </div>
    </section>
  );
}
