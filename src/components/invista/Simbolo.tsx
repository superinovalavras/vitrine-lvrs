import type { Porta } from "@/data/invista";

/**
 * Simbolo de cada vocacao (19/11/2026): substitui as logos LVRS+ coloridas na
 * home, que fala de Lavras em geral. Desenho em linha, na cor da vertical
 * (currentColor herda --ac).
 *  - agro: broto saindo do solo
 *  - food: grao de cafe
 *  - tech: chip
 */
const DESENHO: Record<Porta, JSX.Element> = {
  agro: (
    <>
      <path d="M24 42V22" />
      <path d="M24 26c0-8 6-13 15-13 0 9-6 13-15 13Z" />
      <path d="M24 30c0-7-5-11-13-11 0 7 5 11 13 11Z" />
      <path d="M10 42h28" />
    </>
  ),
  food: (
    <>
      <ellipse cx="24" cy="24" rx="12" ry="17" transform="rotate(30 24 24)" />
      <path d="M17 11c8 6 6 20 14 26" />
    </>
  ),
  tech: (
    <>
      <rect x="13" y="13" width="22" height="22" rx="4" />
      <rect x="19" y="19" width="10" height="10" rx="1.5" />
      <path d="M19 6v7M29 6v7M19 35v7M29 35v7M6 19h7M6 29h7M35 19h7M35 29h7" />
    </>
  ),
};

export default function Simbolo({ id, className }: { id: Porta; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {DESENHO[id]}
    </svg>
  );
}
