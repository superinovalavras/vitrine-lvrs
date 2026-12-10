import { useEffect, type RefObject } from "react";
import { semMovimento } from "./comum";

/**
 * Progresso de rolagem de uma secao (o movimento.js da maquete v1, sem Lenis):
 * "preso" = secao alta com miolo sticky (0 no topo, 1 quando o miolo solta);
 * "passa" = enquanto atravessa a tela. Com prefers-reduced-motion nada roda.
 */
export function useProgresso(ref: RefObject<HTMLElement>, modo: "preso" | "passa", aplica: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || semMovimento()) return;
    let raf = 0, ultimo = -1;
    const quadro = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      let p = modo === "preso" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
      p = Math.min(1, Math.max(0, p));
      if (p !== ultimo) { ultimo = p; aplica(p); }
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(quadro); };
    quadro();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => { window.removeEventListener("scroll", pede); window.removeEventListener("resize", pede); cancelAnimationFrame(raf); };
  }, [ref, modo, aplica]);
}

/** Curva suave (smoothstep) usada pelo hero e pelo palco. */
export const liso = (t: number) => t * t * (3 - 2 * t);
