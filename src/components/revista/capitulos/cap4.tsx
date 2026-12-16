import { Abre, Foto, FotoCheia, Lista, Numeros, type Pagina } from "../pecas";

export const CAP4: Pagina[] = [
  { id: "cap4-foto", titulo: "Capítulo 4", miolo: <FotoCheia src="uvas" alt="Caixa cheia de uvas recém-colhidas" legenda="Alma Gerais, dia da colheita da uva (vindima)" /> },
  {
    id: "cap4",
    titulo: "Sul de Minas",
    miolo: (
      <Abre n="4" cor="tech" titulo="Sul de Minas: um Sistema Regional de Inovação" lead="O Sul de Minas não é apenas uma região produtiva. Ele funciona como um Sistema Regional de Inovação (SRI) para o futuro do alimento.">
        <p>É um ecossistema territorial articulado, em que empresas, universidades, governos e sociedade colaboram para gerar inovação, competitividade e valor econômico de longo prazo.</p>
        <p>Em sistemas alimentares, agronegócio e tecnologias aplicadas, é um dos arranjos regionais mais avançados do Brasil, unindo escala de produção, conhecimento científico, capacidade industrial e coordenação institucional.</p>
      </Abre>
    ),
  },
  {
    id: "sri",
    titulo: "O que faz do Sul de Minas um SRI",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>O que faz do Sul de Minas um SRI?</h3>
        <p>Segundo referências internacionais adotadas pela OCDE e pela União Europeia, um Sistema Regional de Inovação se caracteriza por:</p>
        <ul className="rv-linhas claras">
          <li>Alta concentração de instituições de conhecimento</li>
          <li>Interação forte entre academia e indústria</li>
          <li>Base econômica diversificada</li>
          <li>Mecanismos de coordenação e governança</li>
          <li>Capacidade de transformar conhecimento em valor econômico</li>
        </ul>
        <p className="rv-lead menor">O Sul de Minas atende a esses critérios de forma consistente e em evolução.</p>
        <Foto src="cabine" alt="Cabine de um trator com telas de agricultura de precisão" className="sangra fim cresce" />
      </div>
    ),
  },
  {
    id: "territorio",
    titulo: "Escala e estrutura do território",
    miolo: (
      <div className="rv-miolo rv-pilha cor-tech">
        <h3>Escala e estrutura do território</h3>
        <p>O Sul de Minas é formado por uma rede de cidades médias que operam de modo policêntrico e complementar, sem depender de uma única metrópole.</p>
        <Numeros itens={[["2,9 milhões", "de habitantes"], ["155", "municípios"], ["82%", "de taxa de urbanização"]]} />
        <Foto src="relevo-minas" alt="Mapa em relevo de Minas Gerais" className="mapa cresce" />
        <ul className="rv-cidades"><li>Lavras</li><li>Itajubá</li><li>Poços de Caldas</li><li>Pouso Alegre</li><li>Santa Rita do Sapucaí</li><li>Varginha</li></ul>
        <p>Essa estrutura reduz os riscos de concentração, diminui os custos de operação e aumenta a resiliência.</p>
      </div>
    ),
  },
  {
    id: "conhecimento-sul",
    titulo: "A base de conhecimento",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre rv-fundo-turismo">
        <h3 className="grande">A base de conhecimento e inovação</h3>
        <p className="rv-lead menor">O Sul de Minas tem uma das maiores densidades de universidades e instituições de pesquisa do Brasil fora das grandes capitais.</p>
        <ul className="rv-siglario">
          <li><b>UFLA</b>Lavras: agronomia, ciência dos alimentos e biotecnologia</li>
          <li><b>UNIFEI</b>Itajubá: engenharia, energia e eletrônica</li>
          <li><b>UNIFAL</b>universidade federal</li>
          <li><b>IFSULDEMINAS</b>instituto federal</li>
        </ul>
        <div className="rv-cols">
          <Lista itens={["Universidades federais e estaduais", "Rede de ensino técnico (institutos federais e escolas técnicas)", "Centros de pesquisa em agronomia, sistemas alimentares, engenharia e ciências aplicadas"]} />
          <p>Essa base acadêmica abastece continuamente a economia regional com talentos e pesquisa.</p>
        </div>
      </div>
    ),
  },
  {
    id: "polos",
    titulo: "Polos e especialidades",
    miolo: (
      <div className="rv-miolo rv-faixas">
        <header>
          <h3>Polos e especialidades</h3>
          <p>O Sul de Minas concentra polos de inovação que se complementam e reforçam sua estrutura de SRI.</p>
        </header>
        <section className="rv-fundo-agro">
          <h4>Alimentos, agronegócio e bioeconomia</h4>
          <Lista itens={["Produção e pesquisa de café e cafés especiais", "Laticínios e processamento de alimentos", "Ingredientes, nutrição e formulação de alimentos", "Rastreabilidade, sustentabilidade e sistemas de qualidade"]} />
        </section>
        <section className="rv-fundo-tech">
          <h4>Eletrônica, engenharia e tecnologia aplicada</h4>
          <Lista itens={["Corredor tecnológico de Santa Rita do Sapucaí e Itajubá", "Mais de 150 empresas de tecnologia", "Cerca de 14.000 empregos diretos em eletrônica e TIC", "Ligação forte entre engenharia, manufatura e P&D aplicada"]} />
        </section>
        <section className="rv-fundo-food">
          <h4>Plataforma industrial e logística</h4>
          <Lista itens={["Parques industriais e centros logísticos ao longo da BR-381", "Forte presença de empresas nacionais e multinacionais", "Integração com as cadeias de suprimento da indústria paulista"]} />
        </section>
      </div>
    ),
  },
  {
    id: "valor-inovacao",
    titulo: "Da produção ao valor",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre">
        <section>
          <h3>Da produção ao valor movido a inovação</h3>
          <p className="rv-lead menor">O que diferencia o Sul de Minas das regiões produtoras tradicionais é a capacidade de capturar valor além das commodities.</p>
          <div className="rv-cols">
            <div>
              <p>A região se dedica cada vez mais a:</p>
              <Lista itens={["diferenciação de produtos;", "certificação de qualidade e de origem;", "pesquisa aplicada e projetos-piloto;", "integração de princípios ESG;", "transformação da produção agrícola em produtos de marca e de base tecnológica."]} />
            </div>
            <p>Essa mudança alinha a região às tendências globais em sistemas alimentares e sustentabilidade.</p>
          </div>
        </section>
        <section>
          <h3>Governança e coordenação</h3>
          <div className="rv-cols">
            <div>
              <p>Como SRI, o Sul de Minas se caracteriza por uma coordenação crescente entre os atores:</p>
              <Lista itens={["políticas públicas alinhadas à inovação e ao desenvolvimento;", "cooperação entre universidade e indústria;", "iniciativas de desenvolvimento regional;", "redes de colaboração entre cidades."]} />
            </div>
            <p>Essa capacidade de governança é decisiva para a competitividade de longo prazo e para reduzir a incerteza de quem investe.</p>
          </div>
        </section>
      </div>
    ),
  },
  {
    id: "por-que-sul",
    titulo: "Por que o Sul de Minas importa",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3>Posição estratégica no Brasil</h3>
        <div className="rv-cols">
          <div>
            <p>O Sul de Minas se beneficia de:</p>
            <Lista itens={["proximidade de São Paulo, o maior mercado do país;", "acesso aos corredores logísticos nacionais;", "integração com a infraestrutura de exportação;", "possibilidade de operar em todo o país com custos menores."]} />
          </div>
          <p>Para empresas internacionais, isso faz da região uma porta de entrada eficiente para a economia brasileira do alimento e da inovação.</p>
        </div>
        <div className="rv-fecho tech empurra">
          <h3>Por que o Sul de Minas importa como SRI</h3>
          <p>O Sul de Minas oferece o que investidores globais procuram cada vez mais:</p>
          <ul className="rv-linhas"><li>Escala regional suficiente para sustentar o crescimento</li><li>Capacidade de inovação ancorada na ciência</li><li>Base econômica diversificada</li><li>Maturidade institucional</li></ul>
          <p>Nesse Sistema Regional de Inovação, algumas cidades cumprem papéis específicos. <em>Lavras é uma delas.</em> Atua como polo de conhecimento e de coordenação do SRI, sobretudo em sistemas alimentares, agronegócio e inovação aplicada.</p>
        </div>
      </div>
    ),
  },
];
