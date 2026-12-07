import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * O React Router troca de pagina sem recarregar, e o navegador mantem a rolagem
 * de onde a pessoa estava. Aqui: pagina nova abre no topo, e um link com ancora
 * (ex.: /#contato) vai direto para a secao.
 */
export default function RolaAoTrocar() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Espera a pagina nova montar antes de procurar a secao, e repete: partes
      // que medem a propria altura depois de montar (trilha, milestones)
      // empurram a secao para baixo.
      const vai = () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
      const ids = [60, 400, 1000].map((ms) => window.setTimeout(vai, ms));
      return () => ids.forEach(window.clearTimeout);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
