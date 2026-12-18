import { useEffect, useRef } from "react";

/**
 * A revista que abre conforme a pagina rola (faixa da home e de Noticias).
 * Cada folha gira na lombada: [frente, verso], em duplas
 * que existem na revista (4-5, 8-9). Ela para aberta nas paginas
 * 14 e 15. Imagens em /revista/abre, copias leves das paginas.
 * Com "reduzir movimento" ligado, fica fechada, so a capa.
 */
const FOLHAS = [[1, 4], [5, 8], [9, 14]];
const BASE = 15;
const img = (n: number) => `/revista/abre/${String(n).padStart(2, "0")}.webp`;

const entre = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => t * t * (3 - 2 * t);

export function RevistaAbre() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const livro = el.firstElementChild as HTMLElement;
    const folhas = Array.from(livro.querySelectorAll<HTMLElement>(".ra-folha"));
    let quadro = 0;
    let atual = 0;
    let antes = 0;

    const desenha = (p: number) => {
      livro.style.setProperty("--abre", String(suave(entre(p / 0.5))));
      folhas.forEach((f, i) => {
        // Uma folha comeca antes de a anterior terminar, como na mao.
        const t = suave(entre((p - i * 0.22) / 0.56));
        const z = (1 - t) * (folhas.length - i) + t * (i + 1);
        f.style.transform = `translateZ(${z}px) rotateY(${-180 * t}deg)`;
      });
    };

    /** 0 a 1: comeca a folhear ja entrando na tela, e chega ao meio dela aberta. */
    const alvo = () => {
      const tela = window.innerHeight;
      const r = el.getBoundingClientRect();
      const meio = r.top + window.scrollY + r.height / 2;
      const fim = document.documentElement.scrollHeight - tela;
      const de = Math.max(-60, meio - tela);
      // Faixa no alto da pagina (Noticias): a capa ja levanta ao chegar (-60), e sobra rolagem para abrir.
      const ate = Math.min(fim, Math.max(de + 260, meio - tela * 0.52));
      // Pagina sem rolagem que chegue: abre sozinha.
      return ate - de < 80 ? 1 : entre((window.scrollY - de) / (ate - de));
    };

    // Segue a rolagem com leve atraso, medido em tempo: igual em tela de 60 ou 120 Hz.
    const anda = (agora: number) => {
      const passo = 1 - Math.exp(-(antes ? agora - antes : 16) / 130);
      antes = agora;
      const falta = alvo() - atual;
      atual = Math.abs(falta) < 0.001 ? atual + falta : atual + falta * passo;
      desenha(atual);
      quadro = Math.abs(falta) < 0.001 ? 0 : requestAnimationFrame(anda);
    };
    const acorda = () => { if (!quadro) { antes = 0; quadro = requestAnimationFrame(anda); } };

    // So trabalha com a faixa na tela.
    const vigia = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener("scroll", acorda, { passive: true });
        window.addEventListener("resize", acorda);
      } else {
        window.removeEventListener("scroll", acorda);
        window.removeEventListener("resize", acorda);
      }
      acorda();
    });
    desenha(0);
    vigia.observe(el);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", acorda);
      window.removeEventListener("resize", acorda);
    };
  }, []);

  return (
    <div className="ra" ref={raiz}>
      <div className="ra-livro">
        <img className="ra-base" src={img(BASE)} alt="" loading="lazy" />
        {FOLHAS.map(([frente, verso], i) => (
          <div key={frente} className="ra-folha" style={{ transform: `translateZ(${FOLHAS.length - i}px)` }}>
            <img src={img(frente)} alt="" loading="lazy" />
            <img className="verso" src={img(verso)} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
