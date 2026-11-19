import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { PORTAS, PORTAS_ORDEM, type Porta } from "@/data/invista";
import { chave, semMovimento, tx } from "./comum";
import Simbolo from "./Simbolo";

function ConteudoSetor({ id }: { id: Porta }) {
  const { lang, L } = useLanguage();
  const d = PORTAS[id];
  return (
    <div className="inv-setor">
      <div>
        <Simbolo id={id} className="inv-simbolo inv-setor-logo" />
        <h3>{comEnfase(t(d.titulo, lang), t(d.enfase, lang))}</h3>
        <p className="lv-lead">{t(d.texto, lang)}</p>
        <div className="inv-mini">
          {d.mini.map((m) => (
            <div key={chave(m.valor)}><b>{tx(m.valor, lang)}</b><span>{t(m.legenda, lang)}</span></div>
          ))}
        </div>
        <div className="inv-bloco">
          <h4>{d.empresasTitulo ? t(d.empresasTitulo, lang) : L("Quem já está aqui", "Who is already here")}</h4>
          <div className="inv-pills">{d.empresas.map((e) => <span key={e}>{e}</span>)}</div>
        </div>
        <div className="inv-bloco">
          <h4>{L("Talento e pesquisa", "Talent and research")}</h4>
          <div className="inv-pills">{d.talento.map((e) => <span key={chave(e)}>{tx(e, lang)}</span>)}</div>
        </div>
      </div>
      <div>
        <div className="inv-foto"><img src={d.foto} alt={t(d.legendaFoto, lang)} loading="lazy" /></div>
        {d.depoimento && (
          <blockquote className="inv-depo inv-bloco">
            “{t(d.depoimento.texto, lang)}”<cite>{t(d.depoimento.autor, lang)}</cite>
          </blockquote>
        )}
        <div className="inv-bloco">
          <h4>{t(d.listaTitulo, lang)}</h4>
          <ul className="inv-lista">{d.lista.map((l) => <li key={l.pt}>{t(l, lang)}</li>)}</ul>
        </div>
        <a className="lv-btn" href="#contato">
          {L("Falar sobre", "Talk about")} {t(d.rotulo, lang)} →
        </a>
      </div>
    </div>
  );
}

export default function Setor({ porta, escolher }: { porta: Porta | null; escolher: (p: Porta) => void }) {
  const { lang, L } = useLanguage();
  // Antes de a pessoa escolher, o quadro mostra o Agro (primeira porta).
  const ativa = porta ?? "agro";
  const [mostrada, setMostrada] = useState<Porta>(ativa);
  const [cortina, setCortina] = useState(0);

  useEffect(() => {
    if (ativa === mostrada) return;
    if (semMovimento()) return setMostrada(ativa);
    // A cortina cobre o quadro na metade da animacao; e ai que o conteudo troca.
    setCortina((c) => c + 1);
    const id = window.setTimeout(() => setMostrada(ativa), 400);
    return () => window.clearTimeout(id);
  }, [ativa, mostrada]);

  return (
    <section className="lv-sec" id="setor" style={{ scrollMarginTop: 44 }}>
      <div className="lv-wrap">
        <div className="inv-setor-top">
          <div>
            <span className="lv-tag">{L("A vocação certa para seu negócio", "The right vocation for your business")}</span>
            <h2 className="lv-h2" style={{ marginBottom: 0 }}>{L("Futuro do mundo está aqui.", "The future of the world is here.")}</h2>
          </div>
          <div className="inv-chips" role="group" aria-label={L("Setor", "Sector")}>
            {PORTAS_ORDEM.map((id) => (
              <button key={id} type="button" aria-pressed={ativa === id} onClick={() => escolher(id)}>
                {t(PORTAS[id].rotulo, lang).toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="inv-palco">
          <div key={cortina} className={`inv-cortina${cortina ? " vai" : ""}`} />
          <ConteudoSetor id={mostrada} />
        </div>
      </div>
    </section>
  );
}
