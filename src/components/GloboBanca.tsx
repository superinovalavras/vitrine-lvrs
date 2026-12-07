import { useEffect, useRef } from "react";

/**
 * Globo da Banca de Ideias: 1.000 pontos (as pessoas simuladas) numa esfera
 * girando, com o anel verde. Tirado da cena 1 do reel da Banca
 * (Claude editor/clientes/vale-dos-ipes/projetos/2026-11-18_reels_banca-de-ideias),
 * com as cores da identidade Vale dos Ipes. Gira so quando esta na tela; com
 * movimento reduzido, fica parado.
 */
const PAL = ["#b45ccf", "#e66f11", "#94b338", "#f29a52", "#d7a6e8", "#e0c040"];
const N = 1000;
const PONTOS = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), th = i * 2.39996;
  return [Math.cos(th) * r, y, Math.sin(th) * r, PAL[i % PAL.length]] as const;
});

export default function GloboBanca() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visivel = true, t0 = performance.now();

    const desenha = (t: number) => {
      const dpr = window.devicePixelRatio || 1;
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R0 = Math.min(w, h) * 0.4, rot = t * 0.45, esc = R0 / 270;
      ctx.strokeStyle = "rgba(148,179,56,.55)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, R0 * 1.25, R0 * 0.3, -0.12, 0, 7); ctx.stroke();
      const vis = PONTOS.map(([x, y, z, c]) => [x * Math.cos(rot) + z * Math.sin(rot), y, -x * Math.sin(rot) + z * Math.cos(rot), c] as const)
        .sort((a, b) => a[2] - b[2]);
      for (const [x, y, z, c] of vis) {
        ctx.globalAlpha = 0.35 + 0.65 * (z + 1) / 2;
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.arc(cx + x * R0, cy + y * R0, (2.5 + 3.5 * (z + 1) / 2) * 1.5 * esc, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const quadro = (agora: number) => {
      desenha((agora - t0) / 1000);
      if (visivel) raf = requestAnimationFrame(quadro);
    };

    if (parado) { desenha(1.2); return; }
    const obs = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visivel) { t0 = performance.now() - 1200; raf = requestAnimationFrame(quadro); }
    });
    obs.observe(cv);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return <canvas ref={ref} className="globo-banca" aria-hidden="true" />;
}
