import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Download, LayoutGrid, Maximize, Minimize, Type, X, ZoomIn, ZoomOut } from "lucide-react";
import { Leitura } from "@/components/revista/Leitura";
import { Livro, type LivroRef } from "@/components/revista/Livro";
import { arquivo, PAGINAS } from "@/components/revista/paginas";
import { useTitulo } from "@/components/Pagina";
import "@/styles/revista.css";

const TOTAL = PAGINAS.length;

/**
 * Leitor da revista: o livro que folheia, miniaturas, tela cheia e "Ler
 * texto" (o mesmo conteudo em letra grande). De longe, a revista inteira na
 * mesa; de perto, uma pagina so (a camera mora em livro3d.ts). ?p=7 abre na pagina 7.
 */
export default function Revista() {
  useTitulo("Revista · Edição 2026");
  const [busca] = useSearchParams();
  const [pagina, setPagina] = useState(() => Math.min(Math.max(Number(busca.get("p")) || 1, 1), TOTAL));
  const [painel, setPainel] = useState<"" | "paginas" | "texto">("");
  const [perto, setPerto] = useState(false);
  const [cheia, setCheia] = useState(false);
  const [area, setArea] = useState({ l: 0, a: 0 });
  const raiz = useRef<HTMLDivElement>(null);
  const mesa = useRef<HTMLElement>(null);
  const livro = useRef<LivroRef>(null);

  useEffect(() => {
    const el = mesa.current;
    if (!el) return;
    let t = 0;
    const mede = () => setArea({ l: el.offsetWidth, a: el.offsetHeight - 8 });
    const o = new ResizeObserver(() => { window.clearTimeout(t); t = window.setTimeout(mede, 120); });
    mede();
    o.observe(el);
    return () => { o.disconnect(); window.clearTimeout(t); };
  }, []);

  const aoVer = useCallback((p: number, deperto: boolean) => {
    setPagina(p);
    setPerto(deperto);
    const url = new URL(window.location.href);
    if (p > 1) url.searchParams.set("p", String(p)); else url.searchParams.delete("p");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const ir = useCallback((p: number) => { setPainel(""); livro.current?.ir(p); }, []);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (painel) setPainel(""); else livro.current?.afasta(); }
      if (painel || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") livro.current?.proxima();
      else if (e.key === "ArrowLeft" || e.key === "PageUp") livro.current?.anterior();
      else if (perto && (e.key === "ArrowDown" || e.key === "ArrowUp")) mesa.current?.scrollBy({ top: e.key === "ArrowDown" ? 120 : -120, behavior: "smooth" });
      else if (e.key === "Home") livro.current?.ir(1);
      else if (e.key === "End") livro.current?.ir(TOTAL);
      else return;
      e.preventDefault();
    };
    const tela = () => setCheia(!!document.fullscreenElement);
    window.addEventListener("keydown", tecla);
    document.addEventListener("fullscreenchange", tela);
    return () => { window.removeEventListener("keydown", tecla); document.removeEventListener("fullscreenchange", tela); };
  }, [painel, perto]);

  const uma = area.l < area.a * 1.05;
  const fechada = pagina === 1 || pagina === TOTAL;
  const aberta = uma || perto || fechada ? [pagina] : pagina % 2 ? [pagina - 1, pagina] : [pagina, pagina + 1];
  const onde = aberta.length > 1 ? `${aberta[0]}–${aberta[1]}` : `${aberta[0]}`;

  return (
    <div className="rv" ref={raiz}>
      <header className="rv-barra">
        <Link to="/" className="rv-marca" aria-label="Voltar ao site de Lavras">Lavras</Link>
        <h1 className="rv-titulo">Revista da cidade <span>Primeira edição · 2026</span></h1>
        <div className="rv-acoes">
          <button type="button" onClick={() => setPainel("paginas")}><LayoutGrid aria-hidden="true" /><span>Páginas</span></button>
          <button type="button" onClick={() => setPainel("texto")}><Type aria-hidden="true" /><span>Ler texto</span></button>
          <a href="/revista/revista-lavras-2026.pdf" download aria-label="Baixar em PDF, 15 MB"><Download aria-hidden="true" /><span>Baixar PDF</span></a>
          {document.fullscreenEnabled && (
            <button type="button" onClick={() => (cheia ? document.exitFullscreen() : raiz.current?.requestFullscreen())}>
              {cheia ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}<span>{cheia ? "Sair da tela cheia" : "Tela cheia"}</span>
            </button>
          )}
        </div>
      </header>

      <main
        className="rv-mesa"
        ref={mesa}
        onClick={(e) => {
          const alvo = (e.target as HTMLElement).closest<HTMLElement>("[data-pagina]");
          if (alvo) ir(Number(alvo.dataset.pagina));
        }}
      >
        <div className="rv-area">
          {area.l > 0 && <Livro ref={livro} largura={area.l} altura={area.a} inicial={pagina} aoVer={aoVer} />}
        </div>
      </main>

      <nav className="rv-rodape" aria-label="Folhear">
        <button type="button" onClick={() => livro.current?.anterior()} disabled={pagina === 1} aria-label="Página anterior"><ChevronLeft aria-hidden="true" /></button>
        <p aria-live="polite">{onde} <span>de {TOTAL}</span></p>
        <button type="button" onClick={() => livro.current?.proxima()} disabled={aberta[aberta.length - 1] === TOTAL} aria-label="Próxima página"><ChevronRight aria-hidden="true" /></button>
        <button type="button" className="rv-distancia" disabled={fechada} onClick={() => (perto ? livro.current?.afasta() : livro.current?.aproxima())}>
          {perto ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}<span>{perto ? "Ver inteira" : "Aproximar"}</span>
        </button>
      </nav>

      {painel && (
        <div className={`rv-painel ${painel}`} role="dialog" aria-modal="true" aria-label={painel === "texto" ? "Texto da página" : "Páginas da revista"}>
          <div className="rv-painel-topo">
            <p>{painel === "texto" ? `Página ${onde}` : "Páginas"}</p>
            <button type="button" autoFocus onClick={() => setPainel("")}><X aria-hidden="true" /><span>Fechar</span></button>
          </div>
          {painel === "paginas" ? (
            <div className="rv-miniaturas">
              {PAGINAS.map((p, i) => (
                <div key={i} className="item" data-atual={aberta.includes(i + 1) || undefined}>
                  <img className="mini" loading="lazy" src={arquivo("mini", i + 1)} alt="" width={260} height={368} />
                  <button type="button" onClick={() => ir(i + 1)} aria-current={aberta.includes(i + 1) || undefined}>{i + 1}. {p.titulo}</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rv-leitura" onClick={(e) => {
              const alvo = (e.target as HTMLElement).closest<HTMLElement>("[data-pagina]");
              if (alvo) ir(Number(alvo.dataset.pagina));
            }}>
              {aberta.map((n) => <Leitura key={n} pagina={PAGINAS[n - 1]} numero={n} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
