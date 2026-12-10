import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { t } from "@/i18n/translations";
import { VOCACOES, type Vocacao } from "@/data/invista";
import { chave, semMovimento, tx } from "./comum";
import { liso, useProgresso } from "./rolagem";

/**
 * Palco das vocacoes (maquete v1): a secao fica presa e um trilho horizontal
 * passa pelos quatro paineis, parando em cada um. As abas e o bloco LAVRAS do
 * menu acompanham a cor do painel em cena. No celular os paineis empilham.
 */
const N = VOCACOES.length;
const assenta = (x: number) => (x < 0.25 ? 0 : x > 0.75 ? 1 : liso((x - 0.25) / 0.5));
const pos = (a: { ax: number; ay: number; as: number }) =>
  ({ ["--ax" as string]: a.ax, ["--ay" as string]: a.ay, ["--as" as string]: a.as }) as CSSProperties;

/** Rolagem da pagina que deixa o painel k em cena. */
function alvo(sec: HTMLElement, k: number) {
  return window.scrollY + sec.getBoundingClientRect().top + (sec.offsetHeight - window.innerHeight) * ((k + 0.4) / (N - 1 + 0.6));
}

export default function Vocacoes({ inicial }: { inicial?: Vocacao | null }) {
  const { lang, L } = useLanguage();
  const sec = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);

  useProgresso(sec, "preso", useCallback((p: number) => {
    const el = sec.current;
    if (!el) return;
    const bruto = p * (N - 1 + 0.6) - 0.3;
    const i = Math.max(0, Math.min(N - 1, Math.floor(bruto)));
    const q = Math.max(0, Math.min(N - 1, i + assenta(bruto - i)));
    el.style.setProperty("--q", q.toFixed(4));
    const a = Math.round(q);
    setAtivo(a);
    const r = el.getBoundingClientRect(), vh = window.innerHeight;
    document.body.classList.toggle("no-palco", r.top <= 1 && r.bottom >= vh - 1 && window.innerWidth > 860);
    document.body.dataset.cor = r.top < vh * 0.5 && r.bottom > vh * 0.5 ? VOCACOES[a].id : "agro";
  }, []));
  useEffect(() => () => { document.body.classList.remove("no-palco"); delete document.body.dataset.cor; }, []);

  // A frase de cada painel: cada linha fica inteira; se a mais larga nao couber, a fonte diminui.
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const encaixa = () => el.querySelectorAll<HTMLElement>(".frase").forEach((f) => {
      f.style.fontSize = "";
      if (window.innerWidth <= 860) return;
      const larg = (f.closest(".peca") as HTMLElement).clientWidth;
      const maior = Math.max(...Array.from(f.children).map((s) => (s as HTMLElement).scrollWidth));
      if (maior > larg) f.style.fontSize = `${(parseFloat(getComputedStyle(f).fontSize) * larg / maior) * 0.98}px`;
    });
    encaixa();
    document.fonts?.ready.then(encaixa);
    window.addEventListener("resize", encaixa);
    return () => window.removeEventListener("resize", encaixa);
  }, [lang]);

  // /?setor=food (abas do Pacto) abre a home ja no painel da vocacao.
  useEffect(() => {
    const k = VOCACOES.findIndex((v) => v.id === inicial);
    const el = sec.current;
    if (k < 0 || !el) return;
    const r = requestAnimationFrame(() => window.scrollTo({ top: window.innerWidth > 860 ? alvo(el, k) : el.querySelectorAll<HTMLElement>(".painel")[k].getBoundingClientRect().top + window.scrollY - 44 }));
    return () => cancelAnimationFrame(r);
  }, [inicial]);

  const ir = (k: number) => {
    if (sec.current) window.scrollTo({ top: alvo(sec.current, k), behavior: semMovimento() ? "auto" : "smooth" });
  };
  // Sem movimento o trilho nao anda: as abas mostram o painel trocando a classe.
  const estatico = semMovimento();

  return (
    <section className={`v1-vocacoes${estatico ? " estatico" : ""}`} id="porque" ref={sec} aria-label={L("Vocações de Lavras", "Lavras's economic vocations")}>
      <div className="palco">
        <nav className="abas" aria-label={L("Vocações", "Vocations")}>
          {VOCACOES.map((v, k) => (
            <button key={v.id} type="button" aria-current={k === ativo} onClick={() => (estatico ? setAtivo(k) : ir(k))}>{v.rotulo}</button>
          ))}
        </nav>
        <div className="trilho" style={estatico ? ({ ["--q" as string]: ativo } as CSSProperties) : undefined}>
          {VOCACOES.map((v, k) => {
            const externo = v.pagina.startsWith("/viva-lavras");
            return (
              <article key={v.id} className={`painel ${v.id}${k === ativo ? " ativo" : ""}`} style={{ ["--foco" as string]: k === ativo ? 1 : 0 }} aria-hidden={estatico && k !== ativo ? true : undefined}>
                <div className={`peca${v.longa ? " longa" : ""}`}>
                  <h3 className="display frase" style={pos(v.ajuste.frase)}>
                    {t(v.frase, lang).split("|").map((l, i) => <span key={i} style={{ ["--i" as string]: i }}>{l}</span>)}
                  </h3>
                  <div className="objeto" style={pos(v.ajuste.objeto)}>
                    <img src={v.objeto} alt={t(v.alt, lang)} />
                  </div>
                </div>
                <div className="texto" style={pos(v.ajuste.texto)}>
                  <div className="cartao">
                    <p>{t(v.texto, lang)}</p>
                    <div className="mini">
                      {v.mini.map((m) => <div key={chave(m.valor)}><b>{tx(m.valor, lang)}</b><span>{t(m.legenda, lang)}</span></div>)}
                    </div>
                    <Link className="ir" to={v.pagina}>{L("Ver", "See")} {externo ? L("Turismo", "Tourism") : v.rotulo} →</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
