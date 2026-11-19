import { Link, useLocation } from "react-router-dom";
import { ATENDIMENTO } from "@/data/menu";

/**
 * Botao fixo no canto da tela, em todas as paginas: leva ao Atendimento ao
 * investidor. Some na propria pagina de atendimento.
 */
export default function BotaoAtendimento() {
  const { pathname } = useLocation();
  if (pathname === ATENDIMENTO.slug) return null;
  return (
    <Link className="atend-fixo" to={ATENDIMENTO.slug}>
      <span className="i" aria-hidden="true">✉</span>
      <span className="longo">{ATENDIMENTO.titulo}</span>
      <span className="curto">{ATENDIMENTO.curto}</span>
    </Link>
  );
}
