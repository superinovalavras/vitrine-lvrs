import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { PageFlip } from "page-flip";
import { Folha } from "./Folha";
import { PAGINAS } from "./paginas";

export type LivroRef = { proxima: () => void; anterior: () => void; ir: (pagina: number) => void };

const A4 = 297 / 210;

/**
 * O livro que folheia. O page-flip tira as folhas do lugar e mexe no estilo
 * delas, o que brigaria com o React: por isso o React desenha as folhas em um
 * molde escondido, e o livro trabalha em copias desse molde. Mudou o tamanho
 * da janela, o zoom ou o numero de paginas a vista, o livro e refeito na
 * pagina em que estava.
 *
 * `pagina` e o numero impresso (1 = capa).
 */
export const Livro = forwardRef<LivroRef, {
  largura: number; altura: number; zoom: number; inicial: number; aoVirar: (pagina: number) => void;
}>(function Livro({ largura, altura, zoom, inicial, aoVirar }, ref) {
  const molde = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const livro = useRef<PageFlip | null>(null);
  const atual = useRef(inicial);
  const avisa = useRef(aoVirar);
  avisa.current = aoVirar;

  // Uma folha por vez quando a janela e mais alta do que larga.
  const uma = largura < altura * 1.05;
  const folha = Math.floor(Math.min(largura / (uma ? 1 : 2), altura / A4) * zoom);

  useEffect(() => {
    const p = palco.current;
    if (!p || !molde.current || folha < 80) return;
    const alt = Math.round(folha * A4);
    const host = document.createElement("div");
    host.style.width = `${folha * (uma ? 1 : 2)}px`;
    host.style.height = `${alt}px`;
    p.replaceChildren(host);
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pf = new PageFlip(host, {
      width: folha, height: alt, size: "fixed" as never, autoSize: false,
      usePortrait: uma, showCover: true, startPage: atual.current - 1,
      flippingTime: calmo ? 1 : 900, maxShadowOpacity: 0.45,
      mobileScrollSupport: false, useMouseEvents: zoom === 1,
    });
    pf.loadFromHTML(Array.from(molde.current.children, (n) => n.cloneNode(true) as HTMLElement));

    // Fechado (capa ou contracapa), o livro fica no meio do palco.
    const centra = (abrindo = false) => {
      const i = pf.getCurrentPageIndex();
      const x = uma || abrindo ? 0 : i === 0 ? -25 : i >= PAGINAS.length - 1 ? 25 : 0;
      p.style.transform = `translateX(${x}%)`;
    };
    centra();
    pf.on("flip", (e) => {
      atual.current = Number(e.data) + 1;
      centra();
      avisa.current(atual.current);
    });
    pf.on("changeState", (e) => centra(e.data === "flipping" || e.data === "user_fold"));
    livro.current = pf;
    return () => {
      livro.current = null;
      pf.destroy();
    };
  }, [folha, uma, zoom]);

  useImperativeHandle(ref, () => ({
    proxima: () => livro.current?.flipNext(),
    anterior: () => livro.current?.flipPrev(),
    ir: (pagina) => {
      const pf = livro.current;
      if (!pf) return;
      const alvo = Math.min(Math.max(pagina, 1), PAGINAS.length) - 1;
      if (alvo !== pf.getCurrentPageIndex()) pf.flip(alvo);
    },
  }), []);

  return (
    <>
      <div ref={molde} hidden>
        {PAGINAS.map((p, i) => <div key={p.id} className="rv-pagina"><Folha pagina={p} numero={i + 1} /></div>)}
      </div>
      <div ref={palco} className="rv-livro" />
    </>
  );
});
