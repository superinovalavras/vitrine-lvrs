import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { Folha } from "./Folha";
import { Livro3D } from "./livro3d";
import { PAGINAS } from "./paginas";

export type LivroRef = { proxima: () => void; anterior: () => void; ir: (pagina: number) => void };

const A4 = 297 / 210;

/**
 * O livro que folheia. O React desenha as folhas em um molde escondido e o
 * Livro3D (livro3d.ts) trabalha em copias dele, porque a folha que vira e
 * cortada em tiras. Mudou o tamanho da janela, o zoom ou o numero de paginas a
 * vista, o livro e refeito na pagina em que estava.
 *
 * `pagina` e o numero impresso (1 = capa).
 */
export const Livro = forwardRef<LivroRef, {
  largura: number; altura: number; zoom: number; inicial: number; aoVirar: (pagina: number) => void;
}>(function Livro({ largura, altura, zoom, inicial, aoVirar }, ref) {
  const molde = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const livro = useRef<Livro3D | null>(null);
  const atual = useRef(inicial);
  const avisa = useRef(aoVirar);
  avisa.current = aoVirar;

  // Uma folha por vez quando a janela e mais alta do que larga.
  const uma = largura < altura * 1.05;
  // A folga deixa ver a espessura, a capa e a sombra em volta da pagina.
  const folha = Math.floor(Math.min((largura * 0.93) / (uma ? 1 : 2), (altura * 0.93) / A4) * zoom);

  useEffect(() => {
    if (!palco.current || !molde.current || folha < 80) return;
    const l = new Livro3D({
      palco: palco.current, moldes: Array.from(molde.current.children) as HTMLElement[],
      folha, altura: Math.round(folha * A4), uma, plano: zoom !== 1, inicial: atual.current,
      aoVirar: (p) => { atual.current = p; avisa.current(p); },
    });
    livro.current = l;
    return () => { livro.current = null; l.destroi(); };
  }, [folha, uma, zoom]);

  useImperativeHandle(ref, () => ({
    proxima: () => livro.current?.proxima(),
    anterior: () => livro.current?.anterior(),
    ir: (pagina) => livro.current?.ir(pagina),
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
