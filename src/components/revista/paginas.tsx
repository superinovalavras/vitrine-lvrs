import type { ReactNode } from "react";

/**
 * Paginas da revista "Lavras, a capital brasileira do futuro do alimento".
 * Texto-mestre: Vale dos Ipês/pacto/revista/texto-pt.md.
 *
 * Cada pagina e HTML de verdade, desenhado em cqw (1cqw = 1% da largura da
 * folha), entao a mesma marcacao serve ao livro, as miniaturas e, com outro
 * CSS, ao "Ler texto" (src/styles/revista.css).
 *
 * A ordem importa: a capa abre sozinha e depois vem os pares (2-3, 4-5...).
 * O total precisa ser par, para a contracapa fechar sozinha.
 */
export type Pagina = { id: string; titulo: string; miolo: ReactNode };

const IMG = "/revista/";

function Foto({ src, alt, legenda, className = "" }: { src: string; alt: string; legenda?: string; className?: string }) {
  return (
    <figure className={`rv-foto ${className}`}>
      <img src={`${IMG}${src}.webp`} alt={alt} draggable={false} />
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

const Lista = ({ itens }: { itens: string[] }) => (
  <ul className="rv-lista">{itens.map((i) => <li key={i}>{i}</li>)}</ul>
);

const CAPITULOS: { n: string; titulo: string; cor: string; pagina?: number; itens: string[] }[] = [
  { n: "1", titulo: "O futuro do alimento no mundo", cor: "food", pagina: 5, itens: ["Da agricultura aos sistemas alimentares", "A Europa e a transição alimentar", "A oportunidade para novas regiões"] },
  { n: "2", titulo: "Brasil: escala e mercados globais", cor: "agro", itens: ["O Brasil em números", "Liderança em alimentos e agronegócio"] },
  { n: "3", titulo: "Minas Gerais: diversidade e conhecimento", cor: "turismo", itens: ["Potência em alimentos", "Educação, talento e pesquisa"] },
  { n: "4", titulo: "Sul de Minas: Sistema Regional de Inovação", cor: "tech", itens: ["O que faz do Sul de Minas um SRI", "Plataforma industrial e logística"] },
  { n: "5", titulo: "Lavras: a capital brasileira do futuro do alimento", cor: "agro", itens: ["Visão de futuro e projetos estratégicos", "Empresas que já deram certo aqui"] },
  { n: "6", titulo: "Por que Lavras?", cor: "food", itens: ["Apoio ao investidor de ponta a ponta", "Como começar"] },
];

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
  {
    id: "sumario",
    titulo: "Sumário",
    miolo: (
      <div className="rv-miolo rv-sumario">
        <h2>Nesta edição</h2>
        <ol>
          {CAPITULOS.map((c) => (
            <li key={c.n} className={`cor-${c.cor}`}>
              <span className="n" aria-hidden="true">{c.n}</span>
              <div>
                {c.pagina ? <button type="button" data-pagina={c.pagina}>{c.titulo}</button> : <b>{c.titulo}</b>}
                <p>{c.itens.join(" · ")}</p>
              </div>
              {c.pagina && <span className="pg">{c.pagina}</span>}
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "abertura-foto",
    titulo: "Capítulo 1",
    miolo: (
      <div className="rv-cheia rv-dupla esq">
        <Foto src="pulverizador" alt="Pulverizador na lavoura ao amanhecer" legenda="Minas Verde, área de produção em Lavras" />
      </div>
    ),
  },
  {
    id: "abertura",
    titulo: "O futuro do alimento",
    miolo: (
      <div className="rv-cheia rv-dupla dir">
        <Foto src="pulverizador" alt="" />
        <div className="rv-abertura">
          <span className="rv-num" aria-hidden="true">1</span>
          <h2>O futuro do alimento</h2>
          <p>Uma oportunidade de transformação global</p>
        </div>
      </div>
    ),
  },
  {
    id: "transformacao",
    titulo: "Uma transformação profunda",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <p className="rv-lead">
          O sistema alimentar mundial passa por uma das transformações mais profundas do século 21.
        </p>
        <div className="rv-cols">
          <p>
            Com o crescimento da população, a pressão do clima, a mudança nos hábitos de consumo e os avanços da
            tecnologia, o alimento deixou de ser tratado apenas como commodity agrícola. Tornou-se uma indústria
            estratégica, no encontro entre saúde, sustentabilidade, tecnologia e geopolítica.
          </p>
          <p>
            Para investidores e empresas, essa transformação é uma necessidade e também uma das maiores oportunidades
            econômicas das próximas décadas.
          </p>
        </div>
        <Foto src="chuva" alt="Carros com faróis acesos sob chuva forte" className="sangra cresce" />
      </div>
    ),
  },
  {
    id: "pressao",
    titulo: "Um sistema sob pressão",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Um sistema sob pressão</h3>
        <div className="rv-dados dois">
          <p><b>9,7 bilhões</b> de pessoas: a marca que o mundo deve ultrapassar até 2050</p>
          <p><b>+60%</b> de alimentos até meados do século, segundo a FAO</p>
        </div>
        <div className="rv-cols">
          <div>
            <p>Enquanto a população cresce, os sistemas alimentares enfrentam limites estruturais:</p>
            <Lista itens={[
              "instabilidade do clima, que afeta a produtividade e a oferta;",
              "escassez de água e degradação do solo;",
              "alta nos custos de energia e logística;",
              "exigências regulatórias e de ESG cada vez maiores;",
              "demanda por alimentos mais saudáveis, seguros e rastreáveis.",
            ]} />
          </div>
          <div>
            <p>
              A Organização das Nações Unidas para a Alimentação e a Agricultura (FAO) estima que a produção mundial
              precisará crescer cerca de 60% até meados do século, <em>com menos terra, menos água e menor impacto ambiental</em>.
            </p>
            <p>Isso cria uma lacuna estrutural que a expansão agrícola tradicional, sozinha, não resolve.</p>
          </div>
        </div>
        <div className="rv-par cresce">
          <Foto src="merenda" alt="Prato sendo servido em uma cozinha" />
          <Foto src="alunos" alt="Crianças comendo juntas na escola" />
        </div>
      </div>
    ),
  },
  {
    id: "sistemas",
    titulo: "Da agricultura aos sistemas alimentares",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Da agricultura aos sistemas alimentares</h3>
        <p className="rv-lead menor">O futuro do alimento não está em produzir mais commodities. Está em reestruturar cadeias de valor inteiras.</p>
        <Foto src="monitoramento" alt="Tela de monitoramento dentro da cabine de uma máquina agrícola" legenda="Minas Verde, tecnologia de monitoramento e plantio de precisão" className="sangra cresce" />
        <div className="rv-cols">
          <div>
            <p>Os sistemas alimentares modernos integram cada vez mais:</p>
            <Lista itens={[
              "agricultura avançada e de precisão;",
              "processamento de alimentos e ingredientes funcionais;",
              "biotecnologia e proteínas alternativas;",
              "dados, rastreabilidade e plataformas digitais;",
              "economia circular e redução do desperdício;",
              "nutrição, saúde e bem-estar.",
            ]} />
          </div>
          <p>
            O alimento se tornou uma indústria movida a tecnologia, em que o valor nasce no campo e também em P&amp;D,
            processamento, marca, logística e serviços.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "mercado",
    titulo: "Tamanho e ritmo do mercado",
    miolo: (
      <div className="rv-miolo rv-pilha rv-cor-food">
        <h3>Tamanho e ritmo do mercado</h3>
        <p>A escala econômica da transição alimentar é expressiva.</p>
        <dl className="rv-placar">
          <div><dt>US$ 9 trilhões</dt><dd>mercado global de alimentos e bebidas, aproximadamente</dd></div>
          <div><dt>US$ 6 trilhões</dt><dd>indústria de processamento de alimentos, aproximadamente</dd></div>
          <div><dt>US$ 290 bilhões</dt><dd>ou mais em proteínas alternativas, projeção até 2035</dd></div>
          <div><dt>US$ 100 bilhões</dt><dd>ou mais investidos em foodtech no mundo na última década</dd></div>
        </dl>
        <div className="rv-cols">
          <p>Startups de agtech e de inovação em alimentos crescem a taxas anuais de dois dígitos. O crescimento é mais forte em segmentos como:</p>
          <Lista itens={[
            "alimentos funcionais e voltados à saúde;",
            "proteínas vegetais e alternativas;",
            "laticínios sustentáveis e produtos à base de fermentação;",
            "alimentos rastreáveis, premium e com certificação de origem.",
          ]} />
        </div>
      </div>
    ),
  },
  {
    id: "europa",
    titulo: "A Europa e a transição alimentar",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>A Europa e a transição alimentar</h3>
        <div className="rv-cols">
          <div>
            <p>A Europa tem papel central na definição do futuro do alimento, com iniciativas como:</p>
            <Lista itens={[
              "o Pacto Ecológico Europeu (European Green Deal);",
              "a estratégia Do Campo à Mesa (Farm to Fork);",
              "as metas de neutralidade de carbono;",
              "padrões rigorosos de segurança e rastreabilidade dos alimentos.",
            ]} />
            <p>As empresas europeias estão sendo cobradas, e também apoiadas, a repensar como o alimento é produzido, processado e distribuído.</p>
          </div>
          <div>
            <p>Por isso, buscam cada vez mais:</p>
            <Lista itens={[
              "regiões de fornecimento sustentável;",
              "parceiros confiáveis fora da Europa;",
              "territórios com escala, biodiversidade e capacidade de inovação;",
              "cadeias de suprimento resilientes no longo prazo.",
            ]} />
            <p>Esse movimento acelerou o interesse por regiões estratégicas do alimento em todo o mundo.</p>
          </div>
        </div>
        <Foto src="campo-rehagro" alt="Tenda montada em um campo experimental de milho" legenda="Rehagro, campo experimental" className="sangra cresce" />
      </div>
    ),
  },
  {
    id: "geografia",
    titulo: "Por que a geografia importa",
    miolo: (
      <div className="rv-miolo rv-pilha rv-cor-verde">
        <h3 className="grande">Por que a geografia importa mais do que nunca</h3>
        <p className="rv-lead menor">
          Na economia do alimento que vem aí, escolher o lugar é uma decisão estratégica, não um exercício de corte de custos.
        </p>
        <p className="empurra">Hoje as empresas avaliam os territórios por:</p>
        <ul className="rv-linhas">
          <li>Clima e condições naturais</li>
          <li>Acesso a matérias-primas e insumos</li>
          <li>Proximidade de talentos e pesquisa</li>
          <li>Infraestrutura industrial e logística</li>
          <li>Estabilidade regulatória e alinhamento a ESG</li>
          <li>Capacidade de crescer de forma sustentável</li>
        </ul>
        <p>
          Regiões que somam recursos naturais, capacidade industrial e infraestrutura de conhecimento se tornam
          plataformas de crescimento de longo prazo.
        </p>
      </div>
    ),
  },
  {
    id: "inteligencia",
    titulo: "Da produção à inteligência",
    miolo: (
      <div className="rv-cheia rv-citacao">
        <Foto src="colheita" alt="Duas colheitadeiras trabalhando sob céu azul" />
        <div>
          <blockquote>Da produção de alimentos à inteligência do alimento</blockquote>
          <div className="rv-cols">
            <div>
              <p>As regiões do alimento mais competitivas do mundo são as que vão além da produção e investem em inteligência:</p>
              <Lista itens={[
                "agricultura baseada em ciência;",
                "P&D em formulação e processamento de alimentos;",
                "integração entre academia e indústria;",
                "decisões orientadas por dados;",
                "ecossistemas de inovação focados em criar valor.",
              ]} />
            </div>
            <p>
              Isso explica por que os polos de inovação em alimentos surgem em territórios específicos: não por acaso,
              mas onde as condições se alinham.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "oportunidade",
    titulo: "A oportunidade para novas regiões",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>A oportunidade para novas regiões do alimento</h3>
        <div className="rv-cols">
          <div>
            <p>Enquanto as empresas globais repensam cadeias de suprimento e estratégias de inovação, cresce a oportunidade para que novas regiões se firmem como:</p>
            <Lista itens={[
              "plataformas de produção sustentável de alimentos;",
              "polos de tecnologia e inovação em alimentos;",
              "pontes entre mercados globais e recursos locais.",
            ]} />
          </div>
          <p>O que define essas regiões não é só o volume, mas a capacidade de combinar escala, qualidade, conhecimento e governança.</p>
        </div>
        <div className="rv-fecho empurra">
          <h3>O ponto de partida</h3>
          <p>Entender o futuro do alimento é essencial para entender por que certos territórios ganham relevância para o investimento internacional.</p>
          <p className="frase">O Brasil é um desses territórios.</p>
          <p>E, dentro do Brasil, algumas regiões e cidades estão em posição estratégica para ter papel de destaque nesse novo sistema alimentar global.</p>
        </div>
      </div>
    ),
  },
  {
    id: "contracapa",
    titulo: "Contracapa",
    miolo: (
      <div className="rv-cheia rv-contracapa">
        <Foto src="contracapa" alt="" />
        <div>
          <p className="nome">Lavras</p>
          <p>Amostra para aprovação: capa, sumário e capítulo 1.</p>
        </div>
      </div>
    ),
  },
];
