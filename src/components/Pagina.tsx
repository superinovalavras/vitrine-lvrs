import { useEffect, type ReactNode } from "react";
import MenuSite from "@/components/MenuSite";
import RodapeSimples from "@/components/RodapeSimples";

/** Titulo da aba do navegador; volta ao padrao do index.html ao sair. */
export function useTitulo(titulo?: string) {
  useEffect(() => {
    if (!titulo) return;
    const antes = document.title;
    document.title = `${titulo} | LVRS+`;
    return () => { document.title = antes; };
  }, [titulo]);
}

/**
 * Casca comum das paginas novas: menu, conteudo e rodape. A cor e a da
 * vertical (data-vertical), que por enquanto e a do Pacto em todas.
 */
export default function Pagina({ titulo, vertical = "pacto", children }: { titulo?: string; vertical?: string; children: ReactNode }) {
  useTitulo(titulo);
  return (
    <div className="lv" data-vertical={vertical}>
      <a href="#conteudo" className="skip-to-content">Pular para o conteúdo</a>
      <MenuSite />
      <main id="conteudo">{children}</main>
      <RodapeSimples />
    </div>
  );
}
