import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Plus, Lightbulb, Globe2, TrendingUp, Handshake, Users, Coins, Rocket, Megaphone, GraduationCap, FlaskConical, ArrowLeftRight, Building2, Target, Box, Microscope, type LucideIcon } from "lucide-react";
import Pagina from "@/components/Pagina";
import { Porta } from "@/pages/Secao";
import { FERRAMENTAS } from "@/data/menu";
import {
  TRILHA_INICIO, TRILHA_CAMINHOS, TRILHA_FIM,
  type EtapaTrilha, type ProgramaEmpreenda,
} from "@/data/programas-empreenda";

/** Um elemento proprio para cada etapa (pedido do Ramon, 04/12/2026). */
const ICONE: Record<string, LucideIcon> = {
  sensibilizacao: Megaphone, educacao: GraduationCap, ideacao: Lightbulb,
  "dt-validacao": FlaskConical, "dt-transferencia": ArrowLeftRight, "dt-operacao": Building2,
  "st-validacao": Target, "st-operacao": Rocket,
  "validacao-avancada": Box, tracao: TrendingUp,
};

/**
 * /empreenda/trilha (estrutura/empreenda.md): a trilha empreendedora de
 * Lavras, na horizontal, como o quadro do Cluster AgroFoodTech.
 *
 * A trilha trava na tela e a rolagem a faz andar para o lado. Um caminho curvo
 * se desenha conforme a pessoa avanca; cada etapa e um ponto nele, com um card
 * pequeno (titulo e subtitulo) que cresce e mostra os programas quando a
 * pessoa passa o mouse ou clica. Nada abre sozinho (decisao do Ramon,
 * 04/12/2026). Na etapa 4 o caminho se divide (deeptech em cima, startup
 * embaixo) e volta a se juntar no Sandbox. Cada programa usa as cores dele.
 */

type Ponto = [number, number];

/** Curva suave que passa por todos os pontos (Catmull-Rom em Bezier). */
function curva(p: Ponto[]) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    const c1: Ponto = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: Ponto = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${c[0]},${c[1]}`;
  }
  return d;
}

/** Poe um ponto no meio de cada trecho, alternando para cima e para baixo: o caminho ondula. */
function ondula(p: Ponto[], amp: number): Ponto[] {
  const r: Ponto[] = [];
  p.forEach((pt, i) => {
    r.push(pt);
    const q = p[i + 1];
    if (q) r.push([(pt[0] + q[0]) / 2, (pt[1] + q[1]) / 2 + (i % 2 ? amp : -amp)]);
  });
  return r;
}

/** Arte do topo: a lampada (a ideia) acende, com raios, e os icones de negocio
 *  giram em volta dela: a ideia vira empresa. Estilos em .th-lamp (paginas.css). */
const ORBITA = [TrendingUp, Handshake, Users, Coins, Rocket];
function LampadaIdeia() {
  return (
    <div className="th-lamp" aria-hidden>
      <span className="th-lamp-luz" />
      <svg className="th-lamp-svg" viewBox="0 0 200 240">
        {Array.from({ length: 9 }, (_, i) => {
          const a = (-200 + i * 27.5) * (Math.PI / 180);
          return (
            <line key={i} className="raio" style={{ animationDelay: `${1.2 + i * 0.08}s` }}
              x1={100 + Math.cos(a) * 78} y1={92 + Math.sin(a) * 78} x2={100 + Math.cos(a) * 96} y2={92 + Math.sin(a) * 96} />
          );
        })}
        <path className="vidro" pathLength={1} d="M100 30 C64 30 40 58 40 90 C40 112 52 126 64 138 C72 146 76 154 76 164 L76 172 L124 172 L124 164 C124 154 128 146 136 138 C148 126 160 112 160 90 C160 58 136 30 100 30 Z" />
        <path className="filamento" pathLength={1} d="M86 172 L86 132 L93 118 L100 132 L107 118 L114 132 L114 172" />
        <rect className="base" x="78" y="180" width="44" height="9" rx="4.5" />
        <rect className="base b2" x="84" y="194" width="32" height="9" rx="4.5" />
      </svg>
      <div className="th-lamp-orbita">
        {ORBITA.map((Ic, i) => (
          <span key={i} className={`th-lamp-ic c${i % 3}`} style={{ "--i": i, "--n": ORBITA.length } as CSSProperties}>
            <Ic size={20} strokeWidth={1.8} />
          </span>
        ))}
      </div>
    </div>
  );
}

type Estacao = {
  e: EtapaTrilha;
  rotulo: string;
  x: number;
  y: number;
  /** O card fica acima (cresce para cima) ou abaixo (cresce para baixo) do ponto. */
  lado: "cima" | "baixo";
  caminho?: "deeptech" | "startup";
  /** Altura maxima do card aberto (o resto rola dentro dele). */
  max: number;
};

function Programa({ p }: { p: ProgramaEmpreenda }) {
  const marca = !p.emBreve && p.fundo;
  const estilo = marca
    ? ({ "--pf": p.fundo, "--pt": p.texto ?? "#fff", "--pc": p.cor ?? p.texto ?? "#fff" } as CSSProperties)
    : undefined;
  const conteudo = (
    <>
      {p.logo && marca && <img className="th-logo" src={p.logo} alt="" loading="lazy" />}
      <span className="th-nome">{p.nome}</span>
      {p.realizacao && <span className="th-real">{p.realizacao}</span>}
      {p.emBreve ? (
        <span className="th-selo">Em breve</span>
      ) : (p.link || p.interno) ? (
        <span className="th-ir">{p.link ? <>Site <ArrowUpRight size={14} aria-hidden /></> : <>Conhecer <ArrowRight size={14} aria-hidden /></>}</span>
      ) : null}
    </>
  );
  const cls = `th-prog${p.emBreve ? " breve" : ""}${marca ? " marca" : ""}`;
  if (p.emBreve) return <li className={cls}>{conteudo}</li>;
  if (p.link) return <li><a className={cls} style={estilo} href={p.link} target="_blank" rel="noopener noreferrer">{conteudo}</a></li>;
  if (p.interno) return <li><Link className={cls} style={estilo} to={p.interno}>{conteudo}</Link></li>;
  return <li className={cls} style={estilo}>{conteudo}</li>;
}

function Card({ s, aberto, onAbre }: { s: Estacao; aberto: boolean; onAbre: (id: string | null, clique?: boolean) => void }) {
  const lista = s.e.programas.filter((p) => p.visivel);
  const Icone = ICONE[s.e.id] ?? Lightbulb;
  const soBreve = lista.length > 0 && lista.every((p) => p.emBreve);
  const pos = (s.lado === "cima"
    ? { left: s.x, bottom: `calc(100% - ${s.y}px)`, "--max": `${s.max}px` }
    : { left: s.x, top: s.y, "--max": `${s.max}px` }) as unknown as CSSProperties;
  return (
    <div
      className={`th-est ${s.lado}${s.caminho ? ` ${s.caminho}` : ""}${aberto ? " aberto" : ""}${soBreve ? " breve" : ""}`}
      style={pos}
      data-x={s.x}
      // Hover no conjunto, nao no card: aberto, o conjunto ocupa a altura toda e o
      // mouse continua dentro dele (no card, ele "piscava": abria, saia do mouse e fechava).
      onMouseEnter={() => onAbre(s.e.id)}
      onMouseLeave={() => onAbre(null)}
    >
      <span className="th-no" aria-hidden />
      <article className="th-card">
        <button type="button" className="th-cab" aria-expanded={aberto} aria-controls={`th-${s.e.id}`} onClick={() => onAbre(s.e.id, true)}>
          <span className="th-ico" aria-hidden><Icone size={26} strokeWidth={1.6} /></span>
          <span className="th-rot">{s.rotulo}</span>
          <span className="th-tit">{s.e.titulo}</span>
          <span className="th-sub">{s.e.texto}</span>
          <span className="th-conta">
            {soBreve ? "Em breve" : `${lista.length} ${lista.length === 1 ? "programa" : "programas"}`}
            <Plus size={15} aria-hidden className="th-mais" />
          </span>
        </button>
        <div className="th-corpo" id={`th-${s.e.id}`}>
          <ul className="th-lista">{lista.map((p) => <Programa key={p.id} p={p} />)}</ul>
        </div>
      </article>
    </div>
  );
}

export default function Programas() {
  const secao = useRef<HTMLElement>(null);
  const tela = useRef<HTMLDivElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const fixo = useRef(false);
  const atual = useRef<string | null>(null);
  atual.current = aberto;

  // Mouse: abre ao entrar e fecha ao sair. Clique: fixa o card aberto; um
  // segundo clique no card fixado fecha.
  const abre = useCallback((id: string | null, clique = false) => {
    if (clique) {
      if (id !== null && atual.current === id && fixo.current) { fixo.current = false; setAberto(null); return; }
      fixo.current = id !== null;
      setAberto(id);
      return;
    }
    if (fixo.current) return;
    setAberto(id);
  }, []);

  // Tamanho da tela da trilha: o desenho todo e calculado a partir dele.
  const [tam, setTam] = useState({ w: 1280, h: 600 });
  useLayoutEffect(() => {
    const mede = () => {
      const t = tela.current;
      if (t) setTam({ w: window.innerWidth, h: t.querySelector<HTMLElement>(".th-palco")?.clientHeight ?? 600 });
    };
    mede();
    window.addEventListener("resize", mede);
    return () => window.removeEventListener("resize", mede);
  }, []);

  const desenho = useMemo(() => {
    const { w, h } = tam;
    const cel = w < 640;
    // Distancia entre etapas: uma etapa por tela, com so a ponta da proxima a vista.
    const S = cel ? Math.round(w * 0.9) : Math.round(Math.min(900, Math.max(520, w * 0.62)));
    const x0 = cel ? 28 : Math.max(48, (w - 1180) / 2 + 48);
    const yM = h * 0.5, yD = h * 0.4, yS = h * 0.6;      // linha principal, deeptech, startup
    // Na bifurcacao os cards abrem para fora: deeptech para cima, startup para baixo. Assim nunca se cobrem.
    const onda = h * 0.07;                                  // quanto o caminho ondula
    const xi = x0 + 30;                                     // marco do inicio: a ideia
    const X = (i: number) => xi + (cel ? Math.round(w * 0.62) : Math.round(S * 0.55)) + i * S;
    const folga = 20;

    const est: Estacao[] = [];
    TRILHA_INICIO.forEach((e, i) => {
      const lado = i % 2 === 0 ? "cima" : "baixo";
      const y = yM + (lado === "cima" ? onda : -onda) * 0.6;
      est.push({ e, rotulo: `Etapa ${i + 1}`, x: X(i), y, lado, max: lado === "cima" ? y - folga : h - y - folga });
    });
    const [dt, st] = TRILHA_CAMINHOS;
    dt.etapas.forEach((e, i) => est.push({ e, rotulo: `Deeptech · ${e.titulo}`, x: X(3 + i),  y: yD, lado: "cima", caminho: "deeptech", max: yD - folga }));
    st.etapas.forEach((e, i) => {
      // Desencontrado do deeptech (meia etapa) para os cards nao se cobrirem.
      const x = st.etapas.length === 2 ? X(3.5 + i * 2) : X(3.5 + i);
      est.push({ e, rotulo: `Startup · ${e.titulo}`, x, y: yS, lado: "baixo", caminho: "startup", max: h - yS - folga });
    });
    const n0 = TRILHA_INICIO.length;
    TRILHA_FIM.forEach((e, i) => {
      const lado = i % 2 === 0 ? "baixo" : "cima";
      const y = yM + (lado === "cima" ? onda : -onda) * 0.6;
      est.push({ e, rotulo: `Etapa ${n0 + 2 + i}`, x: X(6.7 + i), y, lado, max: lado === "cima" ? y - folga : h - y - folga });
    });

    const ponto = (s: Estacao): Ponto => [s.x, s.y];
    const ini = est.slice(0, n0), d = est.filter((s) => s.caminho === "deeptech"), sp = est.filter((s) => s.caminho === "startup");
    const fim = est.slice(est.length - TRILHA_FIM.length);
    const divide: Ponto = [X(2.45), yM], junta: Ponto = [X(6.15), yM];
    const xf = X(6.7 + TRILHA_FIM.length - 1) + (cel ? Math.round(w * 0.95) : Math.round(Math.min(580, Math.max(340, w * 0.42))) + 200); // marco do fim: o mundo, depois do card (largura = --lc)
    const fimX = xf + (cel ? Math.round(w * 0.5) : Math.max(300, Math.round(w * 0.35)));
    const caminhos = [
      { id: "a", cls: "pr", ini: xi, fim: divide[0], d: curva([[xi, yM], [(xi + X(0)) / 2, yM + onda * 0.5], ...ini.map(ponto), divide]) },
      { id: "dt", cls: "dt", ini: divide[0], fim: junta[0], d: curva([divide, [X(2.78), (yM + yD) / 2 - onda * 0.3], ...ondula(d.map(ponto), onda * 0.35), [X(5.6), (yM + yD) / 2 - onda * 0.3], junta]) },
      { id: "st", cls: "st", ini: divide[0], fim: junta[0], d: curva([divide, [X(2.95), (yM + yS) / 2 + onda * 0.3], ...ondula(sp.map(ponto), -onda * 0.35), [X(5.85), (yM + yS) / 2 + onda * 0.3], junta]) },
      { id: "b", cls: "pr", ini: junta[0], fim: xf, d: curva([junta, ...fim.map(ponto), [(fim[fim.length - 1].x + xf) / 2, yM + onda * 0.5], [xf, yM]]) },
    ];
    const rotulos = [
      { cls: "dt", txt: `Caminho ${dt.titulo}`, x: X(3) + 36, y: yD + 24 },
      { cls: "st", txt: `Caminho ${st.titulo}`, x: X(3.5) + 36, y: yS - 24 },
    ];
    const marcos = [
      { id: "ini", x: xi, y: yM },
      { id: "fim", x: xf, y: yM },
    ];
    return { est, caminhos, rotulos, marcos, largura: fimX };
  }, [tam]);

  // Rolagem vertical vira deslocamento lateral; o caminho se desenha ate a
  // "frente" (75% da tela) e cada etapa acende quando o caminho chega nela.
  useEffect(() => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const move = () => {
      raf = 0;
      const s = secao.current, t = trilho.current;
      if (!s || !t) return;
      const anda = Math.max(0, desenho.largura - window.innerWidth);
      const total = s.offsetHeight - window.innerHeight;
      const r = s.getBoundingClientRect();
      const prog = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      const dx = prog * anda;
      t.style.transform = `translate3d(${-dx}px,0,0)`;
      s.style.setProperty("--prog", prog.toFixed(4));
      // No fim da rolagem tudo acende, inclusive o marco final (em tela larga a frente nao chegava nele).
      const frente = reduzido || prog > 0.97 ? Infinity : dx + window.innerWidth * 0.78;
      t.querySelectorAll<SVGPathElement>("path[data-ini]").forEach((p) => {
        const a = Number(p.dataset.ini), b = Number(p.dataset.fim);
        const f = Math.min(1, Math.max(0, (frente - a) / (b - a)));
        p.style.strokeDashoffset = String(1 - f);
      });
      t.querySelectorAll<HTMLElement>("[data-x]").forEach((el) => {
        // Atributo, nao classe: o React reescreve className quando o card abre.
        el.toggleAttribute("data-chegou", Number(el.dataset.x) < frente);
      });
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(move); };
    move();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => {
      window.removeEventListener("scroll", pede);
      window.removeEventListener("resize", pede);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [desenho]);

  // Ao abrir por clique/toque, se o card ficou cortado, a rolagem anda ate ele.
  useEffect(() => {
    if (!aberto || !fixo.current) return;
    const id = window.setTimeout(() => {
      const s = secao.current, t = trilho.current;
      const el = document.getElementById(`th-${aberto}`)?.closest(".th-card") as HTMLElement | null;
      if (!s || !t || !el) return;
      const r = el.getBoundingClientRect();
      if (r.left >= 0 && r.right <= window.innerWidth) return;
      const anda = Math.max(0, desenho.largura - window.innerWidth);
      const total = s.offsetHeight - window.innerHeight;
      if (!anda || total <= 0) return;
      const margem = Math.max(16, (window.innerWidth - r.width) / 2);
      const agora = -new DOMMatrix(getComputedStyle(t).transform).m41;
      const alvo = Math.min(anda, Math.max(0, agora + r.left - margem));
      const topo = s.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: topo + (alvo / anda) * total, behavior: "smooth" });
    }, 420);
    return () => window.clearTimeout(id);
  }, [aberto, desenho]);

  const altura = Math.max(0, desenho.largura - tam.w) + (typeof window === "undefined" ? 800 : window.innerHeight);

  const totais = useMemo(() => {
    const todas = [...TRILHA_INICIO, ...TRILHA_CAMINHOS.flatMap((c) => c.etapas), ...TRILHA_FIM];
    return {
      etapas: TRILHA_INICIO.length + 1 + TRILHA_FIM.length,
      programas: todas.flatMap((e) => e.programas).filter((p) => p.visivel && !p.emBreve).length,
    };
  }, []);

  return (
    <Pagina titulo="Trilha empreendedora">
      <header className="ini-topo th-topo">
        <div className="lv-wrap th-hero">
          <div>
            <span className="lv-tag">Empreenda</span>
            <h1 className="th-h1">
              A trilha de quem <em className="s">empreende</em> <span className="th-grad">em Lavras.</span>
            </h1>
            <p className="lv-lead">
              Do primeiro evento à empresa que vende para o mundo. Passe o mouse ou toque em uma etapa para ver os programas.
              Onde ainda falta um programa, a trilha mostra: é o que o ecossistema está construindo.
            </p>
            <ul className="th-legenda">
              <li className="pr"><i />{totais.etapas} etapas · {totais.programas} programas</li>
              <li className="dt"><i />Caminho Deeptech</li>
              <li className="st"><i />Caminho Startup</li>
              <li className="breve"><i />Em breve</li>
            </ul>
          </div>
          <LampadaIdeia />
        </div>
      </header>

      <section className="th" ref={secao} style={{ height: altura }} aria-label="Trilha empreendedora">
        <div className="th-tela" ref={tela}>
          <div className="th-nevoa" aria-hidden><span /><span /></div>
          <div className="th-palco">
            <div className="th-trilho" ref={trilho} style={{ width: desenho.largura }}>
              <svg className="th-svg" width={desenho.largura} height={tam.h} aria-hidden>
                {desenho.caminhos.map((c) => (
                  <g key={c.id} className={c.cls}>
                    <path className="fundo" d={c.d} />
                    <path className="linha" d={c.d} pathLength={1} data-ini={c.ini} data-fim={c.fim} />
                  </g>
                ))}
              </svg>
              {desenho.rotulos.map((r) => (
                <span key={r.cls} className={`th-cam ${r.cls}`} style={{ left: r.x, top: r.y }}>
                  {r.cls === "dt" ? <Microscope size={15} aria-hidden /> : <Rocket size={15} aria-hidden />}{r.txt}
                </span>
              ))}
              <div className="th-marco comeco" style={{ left: desenho.marcos[0].x, top: desenho.marcos[0].y }} data-x={desenho.marcos[0].x - 400}>
                <span className="th-marco-ic"><Lightbulb size={30} strokeWidth={1.6} aria-hidden /></span>
                <span className="th-marco-txt"><b>Tudo começa com uma ideia</b>Siga a trilha →</span>
              </div>
              <div className="th-marco chegada" style={{ left: desenho.marcos[1].x, top: desenho.marcos[1].y }} data-x={desenho.marcos[1].x}>
                <span className="th-marco-ic"><Globe2 size={32} strokeWidth={1.6} aria-hidden /></span>
                <span className="th-marco-txt"><b>Sua empresa no mundo</b>Lavras é o ponto de partida</span>
              </div>
              {desenho.est.map((s) => (
                <Card key={s.e.id} s={s} aberto={aberto === s.e.id} onAbre={abre} />
              ))}
            </div>
          </div>
          <div className="th-barra" aria-hidden><span /></div>
        </div>
      </section>

      {/* Ferramentas logo depois da trilha (04/12/2026): quem terminou de rolar ja ve. */}
      <section id="ferramentas" className="lv-wrap ferr" aria-labelledby="ferr-tit">
        <header className="ferr-topo">
          <span className="lv-tag">Empreenda</span>
          <h2 id="ferr-tit">Ferramentas</h2>
          <p className="lv-lead">Gratuitas, para quem empreende em Lavras. Cada uma é um site próprio, e outras vão entrar aqui.</p>
        </header>
        <div className="sec-portas">
          {FERRAMENTAS.map((p, i) => <Porta key={p.slug} pagina={p} ordem={i} />)}
        </div>
      </section>

      <div className="lv-wrap">
        <aside className="tr-fim">
          <p>Seu programa apoia quem empreende em Lavras e não está aqui?</p>
          <Link className="lv-btn" to="/atendimento">Fale com a gente <ArrowRight size={16} aria-hidden /></Link>
        </aside>
      </div>
    </Pagina>
  );
}
