import { useEffect, type ReactNode } from "react";
import MenuSite from "@/components/MenuSite";
import RodapeSimples from "@/components/RodapeSimples";
import { SoPortugues } from "@/i18n/LanguageContext";

/** Titulo da aba do navegador; volta ao padrao do index.html ao sair. */
export function useTitulo(titulo?: string) {
  useEffect(() => {
    if (!titulo) return;
    const antes = document.title;
    document.title = `${titulo} | Lavras`;
    return () => { document.title = antes; };
  }, [titulo]);
}

/**
 * Casca comum das paginas novas: menu, conteudo e rodape. A cor e a da
 * vertical (data-vertical). O padrao e "cidade": o site e de Lavras, nao do Pacto.
 */
export default function Pagina({ titulo, vertical = "cidade", children }: { titulo?: string; vertical?: string; children: ReactNode }) {
  useTitulo(titulo);
  // As paginas novas ainda so tem portugues (fase 9 traduz).
  return (
    <SoPortugues>
      <div className="lv" data-vertical={vertical}>
        <a href="#conteudo" className="skip-to-content">Pular para o conteúdo</a>
        <MenuSite />
        <main id="conteudo">{children}</main>
        <RodapeSimples />
      </div>
    </SoPortugues>
  );
}
