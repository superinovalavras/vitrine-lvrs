import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import MenuSite from "@/components/MenuSite";
import RodapeSimples from "@/components/RodapeSimples";
import { useTitulo } from "@/components/Pagina";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { t } from "@/i18n/translations";
import { CAPA_VOCACAO, PORTAS, PORTAS_ORDEM, VOCACOES, type Porta } from "@/data/invista";
import { chave, tx } from "@/components/invista/comum";
import { useProgresso } from "@/components/invista/rolagem";
import "@/styles/inicio.css";

/**
 * Pagina de uma vocacao (Agro, Food, Tech), no modelo food.html da maquete v1:
 * capa na cor da vocacao com a frase e a peca, a tese com dois numeros, uma
 * foto grande, quem ja produz aqui e o talento, a fala de quem escolheu a
 * cidade e as outras vocacoes. Conteudo de PORTAS (src/data/invista.ts).
 */
function Sobe({ children, className = "", atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  const { ref, isVisible } = useScrollReveal(0.15);
  return <div ref={ref} className={`voc-sobe${isVisible ? " in" : ""} ${className}`} style={{ ["--d" as string]: `${atraso}s` }}>{children}</div>;
}

export default function Vocacao({ id }: { id: Porta }) {
  const { lang, L } = useLanguage();
  const d = PORTAS[id], v = VOCACOES.find((x) => x.id === id)!, capa = CAPA_VOCACAO[id];
  const [entrou, setEntrou] = useState(false);
  useEffect(() => { const r = window.setTimeout(() => setEntrou(true), 30); return () => window.clearTimeout(r); }, [id]);
  const foto = useRef<HTMLElement>(null);
  useProgresso(foto, "passa", useCallback((p: number) => foto.current?.style.setProperty("--p", p.toFixed(4)), []));
  const outras = PORTAS_ORDEM.filter((p) => p !== id);
  const rotulo = t(d.rotulo, lang);
  useTitulo(`${t(d.rotulo, "pt")} em Lavras`);

  return (
    <div className="lv v1-home voc" data-vertical={id}>
      <a href="#conteudo" className="skip-to-content">{L("Pular para o conteúdo", "Skip to content")}</a>
      <MenuSite />
      <main id="conteudo">
        <section className={`voc-capa ${id}${entrou ? " in" : ""}`}>
          <div className="v1-wrap">
            <div>
              <p className="trilha"><Link to="/">Lavras</Link> / {L("Vocações", "Vocations")} / {rotulo}</p>
              <h1 className="display palavra">
                {t(v.frase, lang).split("|").map((l, i) => <span key={i} className="linha"><span style={{ ["--i" as string]: i }}>{l}</span></span>)}
              </h1>
            </div>
            <figure className={`flutua${capa.recorte ? " recorte" : ""}`}><img src={capa.imagem} alt={t(capa.alt, lang)} /></figure>
          </div>
        </section>

        <section className="voc-tese">
          <Sobe className="v1-wrap">
            <h2 className="display">{t(d.titulo, lang)}</h2>
            <div>
              <p>{t(d.texto, lang)}</p>
              <div className="mini">
                {d.mini.map((m) => <div key={chave(m.valor)}><b>{tx(m.valor, lang)}</b><span>{t(m.legenda, lang)}</span></div>)}
              </div>
            </div>
          </Sobe>
        </section>

        <figure className="voc-foto" ref={foto}>
          <img src={d.foto} alt={t(d.legendaFoto, lang)} loading="lazy" />
          <figcaption>{t(d.legendaFoto, lang)}</figcaption>
        </figure>

        <section className="voc-listas">
          <div className="v1-wrap">
            <div>
              <h2 className="display">{d.empresasTitulo ? t(d.empresasTitulo, lang) : L("Quem já produz aqui", "Who already produces here")}</h2>
              <Sobe className="empresas">{d.empresas.map((e) => <span key={e}>{e}</span>)}</Sobe>
            </div>
            <div>
              <h2 className="display">{L("Talento formado na cidade", "Talent trained in the city")}</h2>
              <Sobe atraso={0.15}><ul className="talento">{d.talento.map((e) => <li key={chave(e)}>{tx(e, lang)}</li>)}</ul></Sobe>
            </div>
            <div className="largo">
              <h2 className="display">{t(d.listaTitulo, lang)}</h2>
              <Sobe atraso={0.1}><ul className="talento">{d.lista.map((l) => <li key={l.pt}>{t(l, lang)}</li>)}</ul></Sobe>
            </div>
          </div>
        </section>

        {d.depoimento && (
          <section className="voc-fala">
            <div className="v1-wrap">
              <Sobe><blockquote>{t(d.depoimento.texto, lang)}</blockquote></Sobe>
              <cite>{t(d.depoimento.autor, lang)}</cite>
            </div>
          </section>
        )}

        <section className="voc-proxima">
          <div className="v1-wrap">
            <p className="display">{L("Outras vocações", "Other vocations")}</p>
            <div className="lados">
              {outras.map((o) => <Link key={o} className={`v1-marca ${o}`} to={`/por-que-lavras/${o}`}>{t(PORTAS[o].rotulo, lang)}</Link>)}
              <Link className="v1-marca turismo" to="/viva-lavras/turismo">{L("Turismo", "Tourism")}</Link>
            </div>
          </div>
        </section>
      </main>
      <RodapeSimples fontes />
    </div>
  );
}
