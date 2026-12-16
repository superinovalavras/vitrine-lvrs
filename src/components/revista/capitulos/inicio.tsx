import { Foto, Lista, type Pagina } from "../pecas";

export const INICIO: Pagina[] = [
  {
    id: "prefeita-foto",
    titulo: "Mensagem da prefeita",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="prefeita" alt="Jussara Menicucci, prefeita de Lavras" legenda="Jussara Menicucci, prefeita de Lavras" className="sangra topo alto cresce" />
        <h3>Mensagem da prefeita</h3>
        <p className="rv-lead menor">Lavras é uma cidade que entende o desenvolvimento como um compromisso de longo prazo, construído com pessoas, conhecimento e colaboração.</p>
      </div>
    ),
  },
  {
    id: "mensagem",
    titulo: "Mensagem da prefeita (continuação)",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <div className="rv-cols">
          <div>
            <p>Como prefeita, tenho a honra de apresentar uma cidade que escolheu organizar seu futuro com clareza, responsabilidade e abertura para parcerias. Nossa visão de desenvolvimento econômico parte de um princípio simples: o crescimento só é sustentável quando educação, inovação, qualidade de vida e atividade produtiva avançam juntas.</p>
            <p>Lavras está no Sul de Minas Gerais, uma das regiões mais dinâmicas e produtivas do Brasil. Ao longo de décadas, a cidade construiu uma base sólida em educação e pesquisa, que forma profissionais e gera conhecimento para a indústria, a inovação e o empreendedorismo. É essa base que permite às empresas encontrar talentos, firmar parcerias produtivas e crescer com confiança.</p>
            <p>Somos uma cidade média, com instituições acessíveis. Em Lavras, o diálogo entre poder público, universidades, empresas e sociedade civil é direto e construtivo. Nossa administração trabalha para simplificar procedimentos, dar clareza a quem investe e apoiar projetos que tragam desenvolvimento econômico, emprego e inovação.</p>
          </div>
          <div>
            <p>Lavras definiu um rumo claro para o futuro. Com a estratégia Lavras+, alinhamos políticas públicas, prioridades de investimento e parcerias em torno de inovação, sustentabilidade, formação de talentos e qualidade de vida. Nosso objetivo é fazer de Lavras uma referência em inteligência e tecnologia aplicadas aos sistemas alimentares e às indústrias ligadas a eles, preservando o que faz da cidade um lugar seguro, acolhedor e equilibrado para viver e trabalhar.</p>
            <p>Acreditamos que os melhores resultados nascem da cooperação. Lavras não busca investidores de passagem, e sim parceiros estratégicos, dispostos a construir projetos duradouros com a cidade e com as pessoas que vivem aqui. Oferecemos transparência, apoio institucional e um ambiente de colaboração para as empresas que escolhem se instalar em nosso território.</p>
            <p>Convido você a conhecer melhor Lavras, a conversar com nossas instituições e a explorar as oportunidades que a cidade oferece. Estamos preparados para receber investimentos com seriedade, compromisso e uma visão de futuro compartilhada.</p>
            <p className="rv-assina"><b>Jussara Menicucci</b>Prefeita de Lavras</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "apresentacao",
    titulo: "Apresentação",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3 className="grande">Apresentação</h3>
        <p className="rv-lead menor">Lavras é uma cidade de Minas Gerais, no coração de uma das regiões mais dinâmicas e inovadoras do país: o Sul de Minas.</p>
        <div className="rv-cols">
          <div>
            <p>Mais do que um município de porte médio, Lavras vem se firmando como plataforma estratégica para o futuro do alimento e para a prosperidade de longo prazo, reunindo ciência, produção, indústria, logística, qualidade de vida e um ambiente institucional voltado a quem investe.</p>
            <p>Em um cenário mundial marcado pela transformação dos sistemas alimentares, por desafios de sustentabilidade, por mudanças no consumo e pela busca de cadeias de suprimento resilientes, Lavras oferece condições raras e integradas. A cidade tem uma universidade federal com reconhecimento acadêmico internacional, uma base agroalimentar e industrial consolidada, infraestrutura logística competitiva, estabilidade institucional e uma visão de longo prazo bem definida, construída com governança colaborativa.</p>
          </div>
          <div>
            <p>A estratégia de Lavras vai além do agronegócio tradicional. Ela abraça toda a cadeia de valor do alimento, da pesquisa e inovação ao processamento, à marca, à logística e ao acesso a mercados, e faz do alimento um motor de diversificação econômica, atração de talentos e desenvolvimento sustentável. Essa visão ganha forma no Lavras+, um modelo de governança que conecta governo, academia, empresas e sociedade em torno de projetos estratégicos e entregas concretas.</p>
            <p>Este documento apresenta Lavras como um território pronto para receber empresas, investidores, centros de pesquisa e empreendedores que queiram operar, inovar e crescer no ecossistema global do alimento. Ele reúne as condições estruturais, os fundamentos econômicos, os arranjos institucionais e a qualidade de vida que fazem de Lavras uma das cidades brasileiras mais preparadas para liderar o futuro do alimento e transformar inovação em prosperidade duradoura.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "posicao",
    titulo: "Uma posição estratégica",
    miolo: (
      <div className="rv-miolo compacta rv-ladeada">
        <div>
          <p className="rv-lead menor">Lavras ocupa uma posição estratégica no Sul de Minas Gerais e oferece uma combinação única de capacidade industrial, formação de talentos, acesso às instituições e qualidade de vida.</p>
          <p>A cidade desponta como plataforma competitiva para empresas e investidores que querem se instalar ou se expandir na América Latina, sobretudo em alimentos, agronegócio, foodtech, biotecnologia e tecnologias aplicadas.</p>
          <p>Em vez de competir como grande centro de produção agrícola, Lavras consolidou seu papel como polo de inteligência, tecnologia e criação de valor no ecossistema agroindustrial e do alimento. A cidade conecta conhecimento científico, processos industriais e cadeias produtivas regionais, o que permite às empresas inovar, agregar valor e crescer com consistência.</p>
          <p>No Sul de Minas, faz parte de um sistema regional de inovação que inclui cidades industriais e de base tecnológica, com acesso logístico direto aos maiores mercados consumidores do país, entre eles São Paulo, Rio de Janeiro e Belo Horizonte. Com isso, as empresas operam com eficiência em escala nacional e aproveitam os custos menores e a rotina mais simples de uma cidade média.</p>
        </div>
        <Foto src="matriz" alt="Torre da Igreja Matriz de Lavras" legenda="Igreja Matriz de Lavras, Paróquia de Sant'Ana" />
      </div>
    ),
  },
  {
    id: "talento-e-instituicoes",
    titulo: "Talento e instituições",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="ufla-portas" alt="Estudantes reunidos no campus da UFLA" legenda="Universidade Federal de Lavras, UFLA de Portas Abertas" className="sangra topo cresce" />
        <h3>Talento e instituições</h3>
        <div className="rv-cols">
          <p>O perfil econômico da cidade se apoia em uma forte base de ensino e pesquisa. Universidades e instituições técnicas formam continuamente profissionais qualificados em engenharia, ciência dos alimentos, agronomia, biotecnologia, gestão e tecnologia. Esse fluxo de talentos reduz o risco na contratação e fortalece a capacidade de inovação e de crescimento das empresas no longo prazo.</p>
          <p>Do ponto de vista institucional, o ambiente de negócios é marcado pela proximidade entre poder público, academia e setor privado. As decisões são mais diretas, os procedimentos administrativos são acessíveis e o governo local apoia ativamente os projetos de investimento alinhados à estratégia da cidade. Essa clareza e essa abertura reduzem de forma significativa a percepção de risco para o investidor internacional que chega ao mercado brasileiro.</p>
        </div>
      </div>
    ),
  },
  {
    id: "lavras-mais",
    titulo: "Lavras+",
    miolo: (
      <div className="rv-cheia rv-sobre">
        <Foto src="lavras-dia" alt="Vista aérea de Lavras com a Serra da Bocaina ao fundo" />
        <div>
          <blockquote>O Lavras+ é a estratégia que orienta o desenvolvimento da cidade no longo prazo</blockquote>
          <p>Ele alinha políticas públicas, prioridades de investimento e parcerias em torno de inovação, sustentabilidade, formação de talentos e qualidade de vida. Com ele, Lavras se apresenta como parceira confiável para empresas que buscam lugares estáveis, previsíveis e voltados para o futuro.</p>
          <div className="rv-cols">
            <p>Em um momento em que empresas do mundo todo repensam cadeias de suprimento, centros regionais e posição de mercado, Lavras é uma opção convincente: uma cidade preparada para receber investimento, capaz de executar e alinhada às agendas globais de sistemas alimentares, sustentabilidade e inovação.</p>
            <p>Este Guia de Investimento não apresenta Lavras como uma aposta especulativa, e sim como uma plataforma estruturada, confiável e acessível para gerar valor de longo prazo no Brasil.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "plano",
    titulo: "O que é o Plano",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>O que é o Plano de Investimento e Desenvolvimento de Lavras?</h3>
        <p className="rv-lead menor">Um documento estratégico oficial, criado para dar orientação clara, transparência e previsibilidade a quem quer se instalar ou ampliar suas atividades em Lavras.</p>
        <div className="rv-cols">
          <div>
            <p>Sua principal finalidade é organizar, comunicar e alinhar a visão econômica de longo prazo da cidade, suas prioridades de desenvolvimento e as condições de investimento, servindo de referência confiável para decisões sobre:</p>
            <Lista itens={["onde instalar o negócio;", "investimento industrial e tecnológico;", "atividades de inovação;", "parcerias com o setor público;", "desenvolvimento territorial de longo prazo."]} />
          </div>
          <p>Este documento não substitui instrumentos legais, regras de zoneamento nem políticas setoriais. Ele funciona como uma referência estratégica que integra desenvolvimento econômico, inovação, sustentabilidade e governança em uma narrativa de investimento coerente.</p>
        </div>
        <Foto src="padaria" alt="Funcionária organiza pães em uma linha de produção" legenda="Jeito Caseiro, fabricante de panificados congelados" className="sangra cresce" />
      </div>
    ),
  },
  {
    id: "plano-visao",
    titulo: "Uma visão de longo prazo",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Uma visão estratégica de longo prazo</h3>
        <div className="rv-cols">
          <div>
            <p>A exemplo dos planos adotados por grandes cidades do mundo, o Plano olha para longe: alinha as oportunidades imediatas às transformações estruturais em curso na cidade e em todo o Sul de Minas.</p>
            <p>Ele foi pensado para continuar válido ao longo do tempo, com atualizações periódicas conforme evoluem a economia, as normas e as prioridades de desenvolvimento.</p>
          </div>
          <div>
            <p>O plano reflete:</p>
            <Lista itens={["as condições econômicas atuais;", "as tendências globais em sistemas alimentares, tecnologia e sustentabilidade;", "as estratégias de integração regional;", "o papel de Lavras no cenário brasileiro de inovação e produção, que está em evolução."]} />
          </div>
        </div>
        <Foto src="cabine-fone" alt="Operadora fala ao telefone na cabine de uma máquina agrícola" className="sangra fim cresce" />
      </div>
    ),
  },
  {
    id: "plano-coordenacao",
    titulo: "Alinhamento e coordenação",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Um instrumento de alinhamento e coordenação</h3>
        <div className="rv-cols">
          <div>
            <p>O Plano serve de ferramenta de coordenação entre:</p>
            <Lista itens={["o governo municipal;", "as instituições de ensino e pesquisa;", "o setor privado;", "a sociedade civil."]} />
            <p>Ao registrar uma visão compartilhada e prioridades bem definidas, o documento reduz incertezas e facilita a cooperação entre todos os envolvidos na atração de investimentos e no desenvolvimento do território.</p>
          </div>
          <div>
            <p>Ao investidor internacional, ele oferece:</p>
            <Lista itens={["uma leitura organizada do contexto local;", "um sinal claro de compromisso institucional;", "uma visão transparente de como a cidade planeja, apoia e conduz seu desenvolvimento."]} />
          </div>
        </div>
        <Foto src="distrito" alt="Avenida recém-asfaltada em área de expansão" className="sangra fim cresce" />
      </div>
    ),
  },
  {
    id: "plano-governanca",
    titulo: "Governança e compromisso",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre rv-fundo-agro">
        <section>
          <h3>Governança e compromisso institucional</h3>
          <p>O Plano de Investimento e Desenvolvimento de Lavras se apoia em um modelo de governança colaborativa, com quatro atores principais:</p>
          <ul className="rv-quatro"><li>Setor público</li><li>Setor privado</li><li>Academia</li><li>Sociedade</li></ul>
          <p>Essa estrutura garante continuidade para além dos ciclos políticos e reforça o compromisso de Lavras com:</p>
          <Lista itens={["a estabilidade institucional;", "o diálogo com investidores;", "o desenvolvimento responsável e sustentável."]} />
        </section>
        <section>
          <h3>Uma referência para investidores e parceiros</h3>
          <p>Para empresas e investidores, este documento deve ser lido como:</p>
          <Lista itens={["um guia de orientação estratégica;", "um instrumento de redução de risco;", "um ponto de partida para o diálogo com as instituições locais."]} />
          <p className="rv-lead menor">Ele mostra onde Lavras está hoje, para onde vai e como parceiros internacionais podem fazer parte desse caminho.</p>
        </section>
      </div>
    ),
  },
  {
    id: "cidade",
    titulo: "Uma cidade com papel regional",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Lavras: uma cidade com papel regional</h3>
        <p className="rv-lead menor">Lavras fica em Minas Gerais, no coração do Sul de Minas. Mais do que um centro de produção, firmou-se como cidade de conhecimento, talento e articulação na região.</p>
        <Foto src="casa-cultura" alt="Casa da Cultura de Lavras, com chafariz e palmeira" legenda="Casa da Cultura de Lavras" className="sangra cresce" />
        <div className="rv-cols">
          <p>A cidade é reconhecida em todo o país pela excelência em ciências agrárias, pesquisa em alimentos e ensino superior. Universidades e instituições de pesquisa têm papel central na vida local e formam profissionais tecnicamente fortes e próximos dos desafios do mundo real.</p>
          <p>Lavras é um lugar onde as ideias são desenvolvidas, testadas e estruturadas antes de chegar a mercados maiores. As empresas que escolhem a cidade ganham proximidade com a produção, acesso a talentos e um ambiente institucional de colaboração.</p>
        </div>
      </div>
    ),
  },
  {
    id: "estilo-de-vida",
    titulo: "Estilo de vida, cultura e cotidiano",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3>Estilo de vida, cultura e cotidiano</h3>
        <p className="rv-lead menor">O jeito de viver em Lavras reflete os valores de Minas Gerais: simplicidade, qualidade e laços humanos fortes.</p>
        <div className="rv-cols">
          <div>
            <p>O café faz parte do dia a dia, como produto e como cultura. É em volta dele que as conversas acontecem, e o cuidado com o processo e com a qualidade está enraizado no modo de pensar local. O mesmo vale para a comida em geral.</p>
            <p>A região é famosa pelos queijos, pelos laticínios, pela cozinha tradicional e pela gastronomia contemporânea. Iniciativas como a Alma Gerais representam esse encontro de tradição e inovação e ligam a identidade local a novos modelos de negócio e novas marcas. O Sul de Minas também é berço dos vinhos de altitude que despontam no Brasil, mais uma camada na cultura gastronômica da região.</p>
          </div>
          <div>
            <p>As pessoas de Lavras são conhecidas pela simpatia, pela proximidade e pela acolhida. A cidade oferece boas escolas, ambiente seguro, deslocamentos curtos e contato com a natureza. A vida é tranquila, mas intelectualmente ativa: ideal para profissionais, famílias e equipes em busca de equilíbrio.</p>
            <p><em>Lavras não é sobre pressa nem excesso. É sobre consistência, bem-estar e trabalho com propósito.</em></p>
          </div>
        </div>
        <div className="rv-par cresce">
          <Foto src="praca" alt="Pessoas caminham sob as árvores da praça" legenda="Praça Dr. Augusto Silva" />
          <Foto src="rosario" alt="Igreja do Rosário, no centro de Lavras" legenda="Igreja do Rosário" />
        </div>
      </div>
    ),
  },
];
