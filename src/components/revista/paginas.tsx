import { CAP1 } from "./capitulos/cap1";
import { CAP2 } from "./capitulos/cap2";
import { CAP3 } from "./capitulos/cap3";
import { CAP4 } from "./capitulos/cap4";
import { CAP5 } from "./capitulos/cap5";
import { CAP5B } from "./capitulos/cap5b";
import { CAP6 } from "./capitulos/cap6";
import { INICIO } from "./capitulos/inicio";
import { Foto, Imagem, type Cor, type Pagina } from "./pecas";

/**
 * Paginas da revista "Lavras, a capital brasileira do futuro do alimento".
 * Texto-mestre: Vale dos Ipês/pacto/revista/texto-pt.md.
 *
 * Cada pagina e HTML de verdade, desenhado em cqw (1cqw = 1% da largura da
 * folha), entao a mesma marcacao serve ao livro, as miniaturas e, com outro
 * CSS, ao "Ler texto" (src/styles/revista.css).
 *
 * A ordem importa: a capa abre sozinha e depois vem os pares (2-3, 4-5...).
 * Todo capitulo abre em pagina par (foto a esquerda, titulo a direita) e o
 * total precisa ser par, para a contracapa fechar sozinha.
 */
const CAPITULOS: { id: string; n: string; titulo: string; cor: Cor; itens: string[] }[] = [
  { id: "cap1", n: "1", titulo: "O futuro do alimento no mundo", cor: "food", itens: ["Da agricultura aos sistemas alimentares", "A Europa e a transição alimentar", "A oportunidade para novas regiões"] },
  { id: "cap2", n: "2", titulo: "Brasil: escala e mercados globais", cor: "agro", itens: ["O Brasil em números", "Liderança em alimentos e agronegócio"] },
  { id: "cap3", n: "3", titulo: "Minas Gerais: diversidade e conhecimento", cor: "turismo", itens: ["Potência em alimentos", "Educação, talento e pesquisa"] },
  { id: "cap4", n: "4", titulo: "Sul de Minas: Sistema Regional de Inovação", cor: "tech", itens: ["O que faz do Sul de Minas um SRI", "Plataforma industrial e logística"] },
  { id: "cap5", n: "5", titulo: "Lavras: a capital brasileira do futuro do alimento", cor: "agro", itens: ["Visão de futuro e projetos estratégicos", "Empresas que já deram certo aqui"] },
  { id: "cap6", n: "6", titulo: "Por que Lavras?", cor: "food", itens: ["Apoio ao investidor de ponta a ponta", "Como começar"] },
];

const paginaDe = (id: string) => PAGINAS.findIndex((p) => p.id === id) + 1;

/** Os numeros saem da ordem das paginas: nada para atualizar a mao. */
function Sumario() {
  return (
    <div className="rv-miolo rv-sumario">
      <h2>Nesta edição</h2>
      <p className="antes">
        {[["mensagem", "Mensagem da prefeita"], ["apresentacao", "Apresentação"], ["plano", "O Plano"]].map(([id, t]) => (
          <button key={id} type="button" data-pagina={paginaDe(id)}>{t} <span>{paginaDe(id)}</span></button>
        ))}
      </p>
      <ol>
        {CAPITULOS.map((c) => (
          <li key={c.n} className={`cor-${c.cor}`}>
            <span className="n" aria-hidden="true">{c.n}</span>
            <div>
              <button type="button" data-pagina={paginaDe(c.id)}>{c.titulo}</button>
              <p>{c.itens.join(" · ")}</p>
            </div>
            <span className="pg">{paginaDe(c.id)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const PAGINAS: Pagina[] = [
  {
    id: "capa",
    titulo: "Capa",
    miolo: (
      <div className="rv-cheia rv-capa">
        <Foto src="capa" alt="Colheitadeira no campo ao pôr do sol" />
        <div className="rv-capa-topo">
          <h1>Lavras</h1>
          <p>A capital brasileira do futuro do alimento</p>
        </div>
        <p className="rv-capa-anos"><span>2026</span><i aria-hidden="true" /><span>2040</span></p>
      </div>
    ),
  },
  {
    id: "lavras",
    titulo: "Lavras vista do alto",
    miolo: (
      <div className="rv-cheia">
        <Foto src="lavras-tarde" alt="Lavras ao entardecer" legenda="Vista aérea de Lavras com a Serra da Bocaina ao fundo" />
      </div>
    ),
  },
  { id: "sumario", titulo: "Sumário", miolo: <Sumario /> },
  ...INICIO, ...CAP1, ...CAP2, ...CAP3, ...CAP4, ...CAP5, ...CAP5B, ...CAP6,
  {
    id: "contracapa",
    titulo: "Contracapa",
    miolo: (
      <div className="rv-cheia rv-contracapa">
        <Foto src="contracapa" alt="" />
        <div>
          <div className="marcas">
            <Imagem src="/revista/logo-governo.webp" alt="Governo de Lavras" />
            <Imagem src="/revista/logo-lvrs.webp" alt="Lavras+, Pacto Lavras pela Inovação" />
            <Imagem src="/revista/logo-vale.webp" alt="Vale dos Ipês" />
          </div>
          <p>Realização: GovUp · Apoio: Cidade Inovadora</p>
        </div>
      </div>
    ),
  },
];
