import type { Porta } from "@/data/invista";

/**
 * Simbolo de cada vocacao (19/11/2026): substitui as logos LVRS+ coloridas na
 * home, que fala de Lavras em geral. Desenho em linha com preenchimento
 * suave, na cor da vertical (currentColor herda --ac / --c).
 *  - agro: muda de tres folhas no canteiro arado, com o sol no canto
 *  - food: xicara de cafe com vapor e um grao no pires
 *  - tech: chip com trilhas de circuito terminando em nos
 *
 * Nos cards da home (.inv-porta) cada um tem animacao propria, em
 * styles/paginas.css: o sol gira e as folhas balancam, o vapor sobe da
 * xicara, os sinais correm pelas trilhas do chip.
 */
const DESENHO: Record<Porta, JSX.Element> = {
  agro: (
    <>
      <g className="s-sol">
        <circle cx="50" cy="13" r="4.5" className="s-preenche" />
        <path d="M50 4v2.5M50 19.5V22M41 13h2.5M56.5 13H59M43.6 6.6l1.8 1.8M54.6 17.6l1.8 1.8M43.6 19.4l1.8-1.8M54.6 8.4l1.8-1.8" />
      </g>
      <path className="s-preenche" d="M6 50c8-6 18-8 26-8s18 2 26 8Z" />
      <path className="s-sulcos" d="M12 56h10M28 56h8M42 56h10" />
      <path className="s-caule" d="M31 47c0-9 0-17 1-24" />
      <path className="s-folha s-folha--e s-preenche" d="M31 40c-2-8-9-12-17-11 1 8 8 12 17 11Z" />
      <path className="s-folha s-folha--d s-preenche" d="M31.5 33c1-8 8-12 16-11-1 8-8 12-16 11Z" />
      <path className="s-broto s-preenche" d="M32 23c-3-4-2-9 2-12 3 4 2 9-2 12Z" />
    </>
  ),
  food: (
    <>
      <path className="s-vapor s-vapor--1" d="M24 22c-3-3 3-6 0-9s3-6 0-8" />
      <path className="s-vapor s-vapor--2" d="M32 22c-3-3 3-6 0-9s3-6 0-8" />
      <path className="s-vapor s-vapor--3" d="M40 22c-3-3 3-6 0-9s3-6 0-8" />
      <path className="s-preenche" d="M15 27h34v9c0 9-7 15-17 15s-17-6-17-15v-9Z" />
      <path d="M49 30h3a6 6 0 0 1 0 12h-4" />
      <path d="M8 56h48" />
      <g className="s-grao">
        <ellipse cx="54" cy="50" rx="3" ry="4.4" transform="rotate(35 54 50)" className="s-preenche" />
        <path d="M52.5 47c1.5 2 1.5 4 3 6" />
      </g>
    </>
  ),
  tech: (
    <>
      <path className="s-trilha" d="M26 22V12l-6-6M38 22V8M42 28h10l6-6M42 36h14M22 28H10l-4 4M22 36H8M28 42v12l-6 4M36 42v14" />
      <g className="s-nos">
        <circle cx="20" cy="6" r="2" /><circle cx="38" cy="6" r="2" />
        <circle cx="58" cy="22" r="2" /><circle cx="58" cy="36" r="2" /><circle cx="6" cy="32" r="2" />
        <circle cx="6" cy="36" r="2" /><circle cx="22" cy="58" r="2" /><circle cx="36" cy="58" r="2" />
      </g>
      <rect x="22" y="22" width="20" height="20" rx="4" className="s-preenche" />
      <rect className="s-nucleo" x="27.5" y="27.5" width="9" height="9" rx="1.5" />
      <path className="s-sinal" d="M26 22V12l-6-6M42 28h10l6-6M36 42v14M22 36H8" />
    </>
  ),
};

export default function Simbolo({ id, className }: { id: Porta; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {DESENHO[id]}
    </svg>
  );
}
