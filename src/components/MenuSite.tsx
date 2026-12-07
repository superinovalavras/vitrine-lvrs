import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SeletorIdioma from "@/components/SeletorIdioma";
import BotaoAtendimento from "@/components/BotaoAtendimento";
import { ATENDIMENTO, NOTICIAS, SECOES, secaoDe } from "@/data/menu";

/**
 * Barra fixa no topo de todas as paginas (repaginacao, 19/11/2026): as 5
 * secoes do site, cada uma com as suas paginas, mais Noticias.
 *
 * No computador, cada secao abre a sua lista ao passar o mouse ou ao receber
 * foco pelo teclado. No celular, o botao Menu abre todas as secoes de uma vez.
 * O mapa vem de src/data/menu.ts.
 *
 * O site e da cidade, nao do Pacto: no canto vai o nome Lavras, nunca o logo
 * LVRS+ (que e a marca do Pacto e so aparece na pagina dele). 19/11/2026.
 * O botao de Atendimento sai daqui, ao lado da barra, para herdar a cor da
 * pagina (fora dela, ficava no amarelo do Pacto).
 */
export default function MenuSite() {
  const { pathname } = useLocation();
  const [aberto, setAberto] = useState(false);
  const atual = secaoDe(pathname)?.id;

  // Ao trocar de pagina: fecha o menu do celular e solta o foco, para a lista
  // da secao clicada nao ficar aberta por causa do :focus-within.
  useEffect(() => {
    setAberto(false);
    (document.activeElement as HTMLElement | null)?.blur?.();
  }, [pathname]);

  return (
    <>
    <nav className="eco" data-aberto={aberto ? "" : undefined} aria-label="Menu do site">
      <div className="eco-linha">
        <Link className="eco-marca" to="/" aria-label="Lavras, página inicial">Lavras</Link>
        <ul className="eco-site">
          {SECOES.map((s) => (
            <li key={s.id} className="eco-item">
              <Link to={s.abre ?? s.slug} aria-current={s.id === atual ? "page" : undefined} aria-haspopup="true">
                {s.titulo} <span className="seta" aria-hidden="true">▾</span>
              </Link>
              <div className="eco-drop">
                {s.paginas.map((p) =>
                  p.externo ? (
                    <a key={p.slug} href={p.externo} target="_blank" rel="noopener noreferrer">
                      {p.titulo} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link key={p.slug} to={p.slug} aria-current={p.slug === pathname ? "page" : undefined}>
                      {p.titulo}
                    </Link>
                  ),
                )}
              </div>
            </li>
          ))}
          <li className="eco-item">
            <Link to={NOTICIAS.slug} aria-current={pathname === NOTICIAS.slug ? "page" : undefined}>
              {NOTICIAS.curto}
            </Link>
          </li>
        </ul>
        <div className="eco-dir">
          <button type="button" className="eco-btn" aria-expanded={aberto} aria-controls="eco-menu" onClick={() => setAberto((a) => !a)}>
            Menu <span className="seta" aria-hidden="true">▾</span>
          </button>
          <SeletorIdioma />
        </div>
      </div>
      <div className="eco-menu" id="eco-menu">
        <div>
          <div className="eco-grid">
            {SECOES.map((s) => (
              <div key={s.id}>
                <h5><Link to={s.abre ?? s.slug}>{s.titulo}</Link></h5>
                {s.paginas.map((p) =>
                  p.externo ? (
                    <a key={p.slug} href={p.externo} target="_blank" rel="noopener noreferrer">
                      {p.titulo} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link key={p.slug} to={p.slug}>{p.titulo}</Link>
                  ),
                )}
              </div>
            ))}
            <div>
              <h5>lvrs.com.br</h5>
              <Link to="/">Início</Link>
              <Link to={NOTICIAS.slug}>{NOTICIAS.titulo}</Link>
              <Link to={ATENDIMENTO.slug}>{ATENDIMENTO.titulo}</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
    <BotaoAtendimento />
    </>
  );
}
