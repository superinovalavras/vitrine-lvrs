import { t, type Language } from "@/i18n/translations";
import type { Texto } from "@/data/invista";

/** Pequenos ajudantes usados por mais de uma secao da home. */
export const tx = (v: Texto, lang: Language) => (typeof v === "string" ? v : t(v, lang));
export const chave = (v: Texto) => (typeof v === "string" ? v : v.pt);
export const semMovimento = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
