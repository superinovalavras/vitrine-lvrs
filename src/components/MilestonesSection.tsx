import { t } from "@/i18n/translations";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CATEGORIAS, ERAS, MARCOS, type Categoria } from "@/data/milestones";

/**
 * Linha do tempo do Vale dos Ipes, 1873–2040.
 *
 * Mesma rolagem da trilha empreendedora (04/12/2026, pedido do Ramon): a secao
 * trava na tela e a rolagem da pagina anda a linha do tempo para o lado.
 * - os marcos alternam acima e abaixo da linha, que acende ate o centro da tela;
 * - o marco do centro cresce e o ano grande do topo acompanha;
 * - as eras sao capitulos clicaveis e o filtro acende so uma categoria.
 */

const COR = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.cor])) as Record<Categoria, string>;

const eraDoAno = (ano: string) => {
  const n = parseInt(ano, 10);
  return ERAS.find((e) => n >= e.de && n <= e.ate)?.id ?? ERAS[0].id;
};

/** Rolagem vertical por pixel lateral: abaixo de 1, a linha anda mais rapido que o dedo. */
const RITMO = 0.7;

export default function MilestonesSection() {
  const { lang, L } = useLanguage();
  const secao = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLOListElement>(null);
  const itens = useRef<(HTMLLIElement | null)[]>([]);
  const [anda, setAnda] = useState(0);
  const [ativo, setAtivo] = useState(0);
  const [frente, setFrente] = useState<Categoria | null>(null);

  // Quanto a linha anda para o lado: largura dela menos a da tela.
  useLayoutEffect(() => {
    const mede = () => {
      const tr = trilho.current;
      if (tr) setAnda(Math.max(0, tr.scrollWidth - window.innerWidth));
    };
    mede();
    window.addEventListener("resize", mede);
    return () => window.removeEventListener("resize", mede);
  }, []);

  const move = useCallback(() => {
    const s = secao.current, tr = trilho.current;
    if (!s || !tr) return;
    const total = s.offsetHeight - window.innerHeight;
    const prog = total > 0 ? Math.min(1, Math.max(0, -s.getBoundingClientRect().top / total)) : 0;
    const dx = prog * anda;
    tr.style.transform = `translate3d(${-dx}px,0,0)`;
    s.style.setProperty("--prog", prog.toFixed(4));
    const centro = dx + window.innerWidth / 2;
    s.style.setProperty("--acende", `${centro}px`);
    let melhor = 0, dist = Infinity;
    itens.current.forEach((li, i) => {
      if (!li) return;
      const meio = li.offsetLeft + 22;
      li.toggleAttribute("data-passou", meio < centro);
      const d = Math.abs(meio - centro);
      if (d < dist) { dist = d; melhor = i; }
    });
    setAtivo(melhor);
  }, [anda]);

  useEffect(() => {
    let raf = 0;
    const pede = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; move(); }); };
    move();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => {
      window.removeEventListener("scroll", pede);
      window.removeEventListener("resize", pede);
      cancelAnimationFrame(raf);
    };
  }, [move]);

  // Leva a pagina ate a rolagem que poe o marco i no centro da tela.
  const irPara = (i: number) => {
    const s = secao.current, li = itens.current[i];
    if (!s || !li || anda <= 0) return;
    const dx = Math.min(anda, Math.max(0, li.offsetLeft + 22 - window.innerWidth / 2));
    const total = s.offsetHeight - window.innerHeight;
    const topo = s.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: topo + (dx / anda) * total, behavior: "smooth" });
  };

  const marco = MARCOS[ativo];
  const eraAtiva = eraDoAno(marco.ano);
  const era = ERAS.find((e) => e.id === eraAtiva);

  return (
    <section
      id="milestones"
      ref={secao}
      className="ms"
      aria-label="Milestones"
      style={{ height: `calc(100vh + ${Math.round(anda * RITMO)}px)` }}
    >
      <div className="ms-tela">
        <div className="ms-nevoa" aria-hidden><span /><span /></div>

        <header className="ms-topo">
          <div>
            <p className="ms-tag">Milestones</p>
            <h2 className="ms-h2">
              {L("Histórico que inspira,", "A history that inspires,")}{" "}
              <em>{L("futuro que desafia.", "a future that challenges.")}</em>
            </h2>
          </div>
          {/* O ano do marco central. key={ano} reinicia a animacao a cada troca. */}
          <div className="ms-ano-caixa" aria-live="polite">
            <span key={marco.ano} className="ms-ano marco-ano" style={{ color: COR[marco.cat] === "#ffffff" ? undefined : COR[marco.cat] }}>
              {marco.ano}
            </span>
            <span className="ms-era-atual">{era ? t(era.rotulo, lang) : null}</span>
          </div>
        </header>

        {/* Eras como capitulos */}
        <nav className="ms-eras sem-barra" aria-label={L("Eras", "Eras")}>
          {ERAS.map((e) => {
            const idx = MARCOS.findIndex((mm) => eraDoAno(mm.ano) === e.id);
            return (
              <button key={e.id} type="button" onClick={() => irPara(idx)} aria-current={e.id === eraAtiva ? "step" : undefined}>
                <span>{e.de}</span>{t(e.rotulo, lang)}
              </button>
            );
          })}
        </nav>

        {/* A linha do tempo */}
        <div className="ms-palco">
          <ol ref={trilho} className="ms-trilho">
            <span className="ms-linha" aria-hidden />
            <span className="ms-linha ms-linha--acesa" aria-hidden />
            {MARCOS.map((mm, i) => {
              const novoAno = i === 0 || MARCOS[i - 1].ano !== mm.ano;
              return (
                <li
                  key={`${mm.ano}-${i}`}
                  ref={(el) => (itens.current[i] = el)}
                  className={`ms-item ${i % 2 === 0 ? "cima" : "baixo"}${i === ativo ? " ativo" : ""}${frente && mm.cat !== frente ? " apagado" : ""}${mm.destaque ? " destaque" : ""}`}
                  style={{ "--c": COR[mm.cat] } as CSSProperties}
                >
                  <span className="ms-no" aria-hidden />
                  <button type="button" className="ms-card" title={t(mm.texto, lang)} onClick={() => irPara(i)} aria-label={`${mm.ano}: ${t(mm.texto, lang)}`}>
                    {mm.img ? (
                      <span className="ms-foto">
                        {/* A proporcao da imagem vira --ar: no hover a caixa cresce ate a imagem caber inteira. */}
                        <img
                          src={mm.img} alt="" loading="lazy" draggable={false}
                          onLoad={(e) => { const im = e.currentTarget; im.parentElement?.style.setProperty("--ar", String(im.naturalHeight / im.naturalWidth)); }}
                        />
                      </span>
                    ) : (
                      <span className="ms-foto ms-foto--ano" aria-hidden>{mm.ano}</span>
                    )}
                    <span className="ms-txt">
                      {novoAno && <span className="ms-ano-p">{mm.ano}</span>}
                      {mm.capitulo && <span className="ms-cap">{mm.capitulo.titulo}</span>}
                      <span className="ms-p">{t(mm.texto, lang)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Filtro por categoria e progresso */}
        <div className="ms-base">
          <div className="ms-filtro">
            <span>{L("Acender", "Highlight")}</span>
            {CATEGORIAS.map(({ id: f, rotulo }) => (
              <button
                key={f}
                type="button"
                aria-pressed={frente === f}
                data-fora={frente && frente !== f ? "" : undefined}
                onClick={() => setFrente(frente === f ? null : f)}
              >
                <i style={{ background: COR[f] }} />
                {t(rotulo, lang)}
              </button>
            ))}
          </div>
          <div className="ms-prog">
            <span>{MARCOS[0].ano}</span>
            <div><i /></div>
            <span>{MARCOS[MARCOS.length - 1].ano}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
