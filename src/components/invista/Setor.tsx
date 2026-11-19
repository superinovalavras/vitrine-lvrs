import { useEffect, useState } from "react";
import SetorSRI from "@/components/SetorSRI";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { PORTAS, PORTAS_ORDEM, type Porta } from "@/data/invista";
import { chave, semMovimento, tx } from "./comum";

function Mapa() {
  const { lang, L } = useLanguage();
  const [on, setOn] = useState(false);
  // As rotas se desenham assim que a porta Sul de Minas aparece.
  useEffect(() => { const id = window.setTimeout(() => setOn(true), 60); return () => window.clearTimeout(id); }, []);
  return (
    <div className={`inv-radar${on ? " on" : ""}`} aria-label={L("Distâncias a partir de Lavras", "Distances from Lavras")}>
      <svg viewBox="0 0 600 520">
        <g className="rotas">
          <path className="rota" d="M300 260 L470 110" /><path className="rota" d="M300 260 L210 470" />
          <path className="rota" d="M300 260 L540 400" /><path className="rota" d="M300 260 L230 330" />
          <path className="rota" d="M300 260 L120 150" />
        </g>
        <circle className="pulso" cx="300" cy="260" r="30" />
        <circle className="lavras" cx="300" cy="260" r="11" />
        <text className="cid" x="300" y="296" textAnchor="middle" style={{ fontWeight: 700 }}>Lavras</text>
        <circle className="ponto" cx="470" cy="110" r="6" /><text className="cid" x="482" y="104">Belo Horizonte</text><text className="km" x="482" y="122">230 km</text>
        <circle className="ponto" cx="210" cy="470" r="6" /><text className="cid" x="222" y="474">São Paulo</text><text className="km" x="222" y="492">370 km</text>
        <circle className="ponto" cx="540" cy="400" r="6" /><text className="cid" x="460" y="430">Rio de Janeiro</text><text className="km" x="460" y="448">450 km</text>
        <circle className="ponto" cx="230" cy="330" r="6" /><text className="cid" x="100" y="334">Varginha</text><text className="km" x="100" y="352">90 km · {L("aeroporto", "airport")}</text>
        <circle className="ponto" cx="120" cy="150" r="6" /><text className="cid" x="40" y="132">Campinas</text><text className="km" x="40" y="114">Viracopos 380 km</text>
      </svg>
      {/* No celular o SVG fica estreito demais para ler os nomes: as distancias
          aparecem em lista e o mapa fica so como desenho. */}
      <ul className="inv-dist">
        <li><b>230 km</b> Belo Horizonte</li>
        <li><b>370 km</b> São Paulo</li>
        <li><b>450 km</b> Rio de Janeiro</li>
        <li><b>90 km</b> Varginha · {L("aeroporto", "airport")}</li>
        <li><b>380 km</b> Viracopos</li>
      </ul>
    </div>
  );
}

function ConteudoSetor({ id }: { id: Porta }) {
  const { lang, L } = useLanguage();
  const d = PORTAS[id];
  return (
    <div className="inv-setor">
      <div>
        <img className="inv-setor-logo" src={d.logo} alt="" />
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
        {d.mapa ? <Mapa /> : <div className="inv-foto"><img src={d.foto} alt={t(d.legendaFoto, lang)} loading="lazy" /></div>}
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
            <span className="lv-tag">{L("A vocação de Lavras para o seu negócio", "Lavras' vocation for your business")}</span>
            <h2 className="lv-h2" style={{ marginBottom: 0 }}>{L("Escolha o seu setor.", "Choose your sector.")}</h2>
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
          {/* O SRI tem identidade propria (guia do SRI Sul de Minas), entao ganha conteudo proprio. */}
          {mostrada === "sri" ? <SetorSRI /> : <ConteudoSetor id={mostrada} />}
        </div>
      </div>
    </section>
  );
}
