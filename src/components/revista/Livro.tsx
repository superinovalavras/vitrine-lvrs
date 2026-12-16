import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { Folha } from "./Folha";
import { Livro3D } from "./livro3d";
import { Molde } from "./molde";
import { PAGINAS } from "./paginas";

export type LivroRef = {
  proxima: () => void; anterior: () => void; ir: (pagina: number) => void;
  aproxima: () => void; afasta: () => void;
};

const A4 = 297 / 210;

/**
 * O livro que folheia. O React desenha as folhas em um molde escondido e o
 * Livro3D (livro3d.ts) trabalha em copias dele, porque a folha que vira e
 * cortada em tiras. Mudou o tamanho da janela, o livro e refeito na pagina e na
 * distancia em que estava.
 *
 * `pagina` e o numero impresso (1 = capa).
 */
export const Livro = forwardRef<LivroRef, {
  largura: number; altura: number; inicial: number; aoVer: (pagina: number, perto: boolean) => void;
}>(function Livro({ largura, altura, inicial, aoVer }, ref) {
  const molde = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const livro = useRef<Livro3D | null>(null);
  const atual = useRef(inicial);
  const quer = useRef<boolean | null>(null);
  const avisa = useRef(aoVer);
  avisa.current = aoVer;

  // Uma folha por vez quando a janela e mais alta do que larga.
  const uma = largura < altura * 1.05;
  // De longe, sobra mesa em volta; de perto, a pagina ocupa a largura, ate o
  // tamanho em que o texto corrido ja esta confortavel.
  const folha = Math.floor(Math.min(largura * (uma ? 0.8 : 0.45), (altura * 0.86) / A4));
  const larguraPerto = 2 * Math.round(Math.min(largura * 0.97, Math.max(780, folha * 1.35)) / 2);

  useEffect(() => {
    if (!palco.current || !molde.current || folha < 80) return;
    const l = new Livro3D({
      palco: palco.current, moldes: Array.from(molde.current.children) as HTMLElement[],
      folha, altura: Math.round(folha * A4), uma, inicial: atual.current,
      // No celular, perto e o normal; no computador, comeca com a revista inteira.
      perto: quer.current ?? uma, area: { l: largura, a: altura }, larguraPerto,
      aoVer: (pagina, perto, q) => { atual.current = pagina; quer.current = q; avisa.current(pagina, perto); },
    });
    livro.current = l;
    return () => { livro.current = null; l.destroi(); };
  }, [folha, uma, largura, altura, larguraPerto]);

  useImperativeHandle(ref, () => ({
    proxima: () => livro.current?.proxima(),
    anterior: () => livro.current?.anterior(),
    ir: (pagina) => livro.current?.ir(pagina),
    aproxima: () => livro.current?.aproxima(),
    afasta: () => livro.current?.afasta(),
  }), []);

  return (
    <>
      <div ref={molde} hidden>
        <Molde.Provider value={true}>
          {PAGINAS.map((p, i) => <div key={p.id} className="rv-pagina"><Folha pagina={p} numero={i + 1} /></div>)}
        </Molde.Provider>
      </div>
      <div ref={palco} className="rv-livro" />
    </>
  );
});
