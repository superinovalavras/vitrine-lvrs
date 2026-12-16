import { Abre, Foto, FotoCheia, Lista, Topicos, type Pagina } from "../pecas";
import { Startup } from "../Startup";

/** Capitulo 5, primeira parte: visao, projetos, governanca, empresas e startups. */
export const CAP5: Pagina[] = [
  { id: "cap5-foto", titulo: "Capítulo 5", miolo: <FotoCheia src="lavras-noite" alt="Vista aérea de Lavras ao anoitecer" legenda="Vista aérea de Lavras" /> },
  {
    id: "cap5",
    titulo: "Lavras, a capital brasileira do futuro do alimento",
    miolo: (
      <Abre n="5" cor="agro" titulo="Lavras: a capital brasileira do futuro do alimento" lead="Lavras escolheu se posicionar no encontro entre sistemas alimentares, ciência, talento e desenvolvimento econômico de longo prazo.">
        <p>Mais do que um território produtivo, a cidade funciona como plataforma de conhecimento, inovação e criação de valor na economia brasileira do alimento, que está em evolução. Esse posicionamento não é acaso. É resultado de ativos estruturais, escolhas institucionais e uma visão clara de futuro.</p>
        <p>Para empresas de agroalimento, foodtech, biotecnologia e inovação aplicada, Lavras oferece uma combinação rara de credibilidade, potencial de escala e simplicidade de operação.</p>
      </Abre>
    ),
  },
  {
    id: "contexto",
    titulo: "Lavras em contexto",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Lavras em contexto: uma cidade brasileira estratégica</h3>
        <p>Lavras é uma cidade média do Sul de Minas, dentro de um dos Sistemas Regionais de Inovação mais dinâmicos do Brasil. Está perto de São Paulo, o maior mercado consumidor e industrial do país, e preserva custos menores, escala humana e acesso fácil às instituições.</p>
        <ul className="rv-linhas claras">
          <li>Forte base acadêmica e de pesquisa</li>
          <li>Integração às cadeias de valor do alimento, regionais e nacionais</li>
          <li>Papel central no ecossistema de inovação do Sul de Minas</li>
          <li>Alta qualidade de vida e capacidade de reter talentos</li>
        </ul>
        <div className="rv-fecho verde empurra">
          <p className="frase">Lavras não compete com as grandes metrópoles. Ela as complementa.</p>
          <p>Oferece o que as grandes cidades têm cada vez mais dificuldade de dar: foco, colaboração e eficiência.</p>
        </div>
      </div>
    ),
  },
  {
    id: "lavras-mais-rumo",
    titulo: "Lavras+: visão, governança e rumo",
    miolo: (
      <div className="rv-cheia rv-sobre escuro">
        <Foto src="restaurante" alt="Salão do restaurante da vinícola, com mesa posta" legenda="Alma Gerais, restaurante da vinícola" />
        <div>
          <blockquote>Lavras+: visão, governança e rumo de longo prazo</blockquote>
          <p className="rv-lead menor">O Lavras+ é a estratégia de desenvolvimento de longo prazo da cidade, criada para orientar o crescimento econômico, a inovação e a qualidade de vida até 2040.</p>
          <p>Ele é uma <em>orientação estratégica</em>, não uma ação de marketing.</p>
        </div>
      </div>
    ),
  },
  {
    id: "visao-2040",
    titulo: "A visão de Lavras para 2040",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3 className="grande">A visão de Lavras para 2040</h3>
        <p className="rv-lead menor">Lavras quer ser a capital brasileira do futuro do alimento, reconhecida no país e no exterior como um território onde ciência, tecnologia, indústria, sustentabilidade e qualidade de vida se encontram para gerar prosperidade de longo prazo.</p>
        <p>Essa visão não posiciona Lavras como produtora de commodities, e sim como plataforma de inovação, criação de valor e soluções globais para o alimento, alinhada aos princípios ESG e ao desenvolvimento orientado por missões.</p>
        <div className="rv-par fim cresce">
          <Foto src="vindima" alt="Mãos colhem um cacho de uva no vinhedo" legenda="Alma Gerais, colheita da uva (vindima)" />
          <Foto src="cafe-cereja" alt="Frutos maduros de café secando no terreiro" legenda="Doce Fruto, secagem do café" />
        </div>
      </div>
    ),
  },
  {
    id: "missoes",
    titulo: "Quatro missões",
    miolo: (
      <div className="rv-miolo compacta rv-faixas missoes">
        <header>
          <h3>Uma cidade orientada por missões</h3>
          <p>Inspirada na abordagem de missões de Mariana Mazzucato, Lavras organiza sua estratégia de desenvolvimento em quatro missões claras, apoiadas em governança, investimento, inovação e capacidade de execução.</p>
        </header>
        <section className="rv-fundo-agro"><h4>Cidade Agro-FoodTech</h4><p>Lavras se firma como polo nacional de inovação em alimentos, biotecnologia e agricultura sustentável, transformando conhecimento acadêmico em soluções de mercado com escala em toda a cadeia do alimento.</p></section>
        <section className="rv-fundo-food"><h4>Cidade Criativa e Gastronômica</h4><p>Alimento, cultura e criatividade se tornam motores da economia. Lavras fortalece sua identidade com gastronomia, experiências e inovação, e transforma comida em cultura, narrativa e valor para o território.</p></section>
        <section className="rv-fundo-turismo"><h4>Cidade Sustentável e Regenerativa</h4><p>Lavras assume a sustentabilidade como infraestrutura. Economia circular, gestão de resíduos, urbanismo verde e regeneração ambiental orientam o desenvolvimento econômico e a atração de investimentos.</p></section>
        <section className="rv-fundo-tech"><h4>Cidade Feliz</h4><p>Inspirada nas Blue Zones, Lavras promove bem-estar, longevidade e coesão social, por reconhecer que a prosperidade econômica de longo prazo depende da qualidade de vida e de um desenho urbano centrado nas pessoas.</p></section>
      </div>
    ),
  },
  {
    id: "projetos",
    titulo: "Projetos estratégicos, 1 a 6",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre cor-agro">
        <h3>Projetos estratégicos</h3>
        <Topicos className="contados" itens={[
          ["Capital Brasileira do Futuro do Alimento", "Lavras consolida sua posição como cidade de referência no Brasil para o futuro do alimento, integrando ciência, indústria, inovação, sustentabilidade e gastronomia para atrair empresas, talentos e investimento global."],
          ["Cluster Agro-Food-Tech", "Conecta universidades, startups, empresas, produtores e governo para transformar ciência em soluções prontas para o mercado, acelerar a inovação e fortalecer cadeias do alimento de alto valor."],
          ["Hub de Inovação Ipêtech", "Onde pesquisa, empreendedorismo e indústria se encontram. Uma plataforma viva de incubação, validação e aceleração de soluções AgroFoodTech, com conexões fortes com o mercado e com investidores."],
          ["Sandbox Regulatório do Futuro do Alimento", "Um ambiente regulatório controlado em que empresas testam novas tecnologias e modelos de negócio em alimentos, reduzindo o risco regulatório e acelerando a inovação com segurança jurídica."],
          ["Governo Digital", "Simplifica processos, reduz a burocracia e melhora a experiência do investidor com uma gestão pública ágil, transparente e orientada por dados."],
          ["MBA em AgroFoodTech", "Um programa de formação executiva que prepara lideranças para a economia do futuro do alimento, integrando ciência, tecnologia, empreendedorismo e desafios de mercado, com oferta contínua de talentos."],
        ]} />
      </div>
    ),
  },
  {
    id: "projetos-2",
    titulo: "Projetos estratégicos, 7 a 12",
    miolo: (
      <div className="rv-miolo compacta rv-pilha cor-agro">
        <Topicos className="contados seis" itens={[
          ["YouX Lab", "Um programa de talentos digitais que conecta jovens da escola pública às demandas reais do mercado em tecnologia, programação e competências digitais, fortalecendo o ecossistema de inovação com inclusão e diversidade."],
          ["Usina de Compostagem", "Um projeto de economia circular que transforma resíduos orgânicos em insumos de alto valor, reduz o impacto ambiental e gera negócios verdes ligados aos sistemas alimentares."],
          ["Estação Férrea: hub criativo e de inovação alimentar", "Um patrimônio histórico reinventado como polo de inovação em alimentos, cultura e economia criativa, que une gastronomia, eventos e regeneração urbana em uma grande vitrine do território."],
          ["Cinturão do Alimento", "Uma estratégia territorial orientada por dados, que organiza a produção agrícola rumo a mais valor, sustentabilidade e inovação e conecta o campo a mercados e oportunidades de investimento."],
          ["Blue Zone Lavras", "Um bairro-modelo inspirado nas regiões mais longevas do mundo, que integra alimentação saudável, desenho urbano, vida comunitária e bem-estar como ativos econômicos e sociais."],
          ["Festival do Futuro do Alimento", "O grande evento da cidade, que conecta ciência, startups, gastronomia, investidores e consumidores e firma Lavras no país como ponto de encontro da inovação e dos negócios do alimento."],
        ]} />
        <Foto src="youx" alt="Turma de jovens do programa reunida para uma foto" legenda="YouX Lab, programa de formação de jovens em tecnologia" className="sangra fim cresce" />
      </div>
    ),
  },
  {
    id: "governanca",
    titulo: "Governança colaborativa",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="pacto" alt="Auditório cheio no lançamento do Pacto Lavras pela Inovação" legenda="Lançamento do Pacto Lavras pela Inovação, Lavras+" className="sangra topo cresce" />
        <h3>Governança colaborativa</h3>
        <div className="rv-cols">
          <div>
            <p>A agenda Lavras+ se estrutura na governança em quádrupla hélice, com:</p>
            <Lista itens={["setor público;", "setor privado;", "universidades e instituições de pesquisa;", "sociedade civil."]} />
          </div>
          <p>Esse modelo aumenta a continuidade para além dos ciclos políticos e reduz a incerteza para o investidor de longo prazo.</p>
        </div>
        <h3>Por que investir em Lavras?</h3>
        <p>Lavras oferece uma lógica econômica convincente para empresas que querem se instalar ou crescer no Brasil.</p>
        <Lista itens={["Proximidade de São Paulo, com custos de operação bem menores", "Acesso a talentos altamente qualificados em agronomia, engenharia, ciência dos alimentos e biotecnologia", "Integração ao ecossistema de alimentos e inovação do Sul de Minas", "Áreas industriais e urbanas disponíveis para expansão", "Governança local previsível e acessível"]} />
      </div>
    ),
  },
  {
    id: "ambiente",
    titulo: "Ambiente de negócios",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre">
        <section>
          <h3>Ambiente de negócios</h3>
          <p className="rv-lead menor">Lavras se destaca pela facilidade de diálogo com o setor público.</p>
          <div className="rv-cols">
            <p>As decisões passam por menos etapas, o acesso às instituições é direto e a coordenação entre as secretarias é mais fluida do que em cidades maiores. Para empresas internacionais, essa proximidade reduz de forma significativa as barreiras de entrada e os atritos na operação.</p>
            <div>
              <p>Na prática, isso significa:</p>
              <Lista itens={["processos administrativos mais rápidos;", "comunicação mais clara;", "mais flexibilidade para atender às necessidades das empresas;", "menores custos de transação."]} />
            </div>
          </div>
        </section>
        <section>
          <h3>Ambiente regulatório e apoio do setor público</h3>
          <p>Lavras adotou uma abordagem pragmática para o desenvolvimento econômico e a inovação, com:</p>
          <ul className="rv-linhas claras">
            <li>Ambiente regulatório alinhado à inovação e à atração de empresas</li>
            <li>Políticas locais de apoio ao empreendedorismo e ao desenvolvimento industrial</li>
            <li>Abertura a parcerias público-privadas</li>
            <li>Apoio estruturado às empresas nas fases de instalação e expansão</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: "facilitador",
    titulo: "Facilitador, e não apenas regulador",
    miolo: (
      <div className="rv-cheia rv-sobre">
        <Foto src="bocaina" alt="Serra da Bocaina vista do alto, sob nuvens" legenda="Vista aérea da Serra da Bocaina" />
        <div>
          <blockquote className="maior">O município atua como facilitador, e não apenas como regulador</blockquote>
          <p className="rv-lead menor">É uma distinção decisiva para quem chega de fora para investir no Brasil.</p>
        </div>
      </div>
    ),
  },
  {
    id: "verde-campo",
    titulo: "Empresas que já deram certo aqui",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3>Empresas que já deram certo aqui</h3>
        <p>O posicionamento de Lavras é reforçado por empresas que escolheram se instalar na cidade e também crescer a partir dela. Um dos casos mais emblemáticos é o da Verde Campo.</p>
        <div className="rv-cols cresce caso">
          <Foto src="verde-campo" alt="Garrafas de bebida da Verde Campo sobre toalhas coloridas" />
          <div>
            <h4>Por que a Verde Campo escolheu Lavras?</h4>
            <p>Referência nacional em inovação e saudabilidade no setor de laticínios, a Verde Campo consolidou sua trajetória em Lavras e transformou a tradição leiteira da região em uma operação industrial de alta tecnologia com alcance nacional.</p>
          </div>
        </div>
        <p>Segundo a direção da empresa, estes fatores pesaram na decisão de permanecer e crescer em Lavras:</p>
        <Topicos className="tres" itens={[
          ["Eficiência operacional", "Estar fora das grandes regiões metropolitanas reduz custos e complexidade, com acesso direto à infraestrutura e aos corredores logísticos."],
          ["Qualidade de vida e retenção de talentos", "A cidade oferece segurança, escolas excelentes e uma rotina equilibrada, o que permite à empresa atrair e manter profissionais de alto nível que querem construir projetos pessoais e profissionais no mesmo lugar."],
          ["Ecossistema e pioneirismo", "Pioneira, a Verde Campo mostrou que é possível construir uma potência nacional a partir de Lavras, abrindo caminho para outras empresas e reforçando a confiança no ambiente econômico da cidade."],
        ]} />
        <p>Para a Verde Campo, Lavras fez da localização uma vantagem competitiva, e não uma limitação, e permitiu à marca levar saúde e inovação do Sul de Minas para todo o Brasil.</p>
      </div>
    ),
  },
  {
    id: "plataforma",
    titulo: "Lavras como plataforma",
    miolo: (
      <div className="rv-cheia rv-sobre inteiro">
        <Foto src="milho-esq" alt="Lavoura de milho vista do alto" />
        <div>
          <blockquote>Lavras como plataforma para o futuro do alimento</blockquote>
          <p className="rv-lead menor">O que diferencia Lavras não é o volume de produção, e sim a inteligência do alimento.</p>
          <div className="rv-cols">
            <div>
              <p>A cidade concentra:</p>
              <Lista itens={["pesquisa e desenvolvimento;", "ciência aplicada;", "processamento industrial;", "empreendedorismo e inovação;", "capacidade de governança."]} />
            </div>
            <div>
              <p>Isso torna Lavras especialmente atraente para:</p>
              <Lista itens={["empresas de foodtech e agritech;", "empresas de biotecnologia e ingredientes;", "empresas focadas em sustentabilidade e ESG;", "centros de P&D e plantas-piloto;", "negócios que buscam posição de longo prazo na economia brasileira do alimento."]} />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "startups",
    titulo: "Startups e inovação em Lavras",
    miolo: (
      <div className="rv-cheia rv-sobre inteiro">
        <Foto src="milho-dir" alt="Pulverizador trabalha na lavoura de milho" />
        <div>
          <blockquote>Startups e inovação em Lavras</blockquote>
          <p className="rv-lead menor">Sem alarde, Lavras construiu um ambiente de inovação de alta qualidade, fortemente ligado a alimentos, agritech, biotecnologia, logística, sustentabilidade e tecnologias aplicadas.</p>
          <div className="rv-cols">
            <div>
              <p>A maioria das startups de Lavras nasce de:</p>
              <Lista itens={["pesquisa universitária;", "desafios reais do agroalimento e da indústria;", "proximidade com produtores, cooperativas e indústrias de alimentos;", "cultura de inovação aplicada."]} />
            </div>
            <div>
              <p>Mais do que pela quantidade, a cidade se destaca pela profundidade, pela base científica e pela tração em mercado real.</p>
              <p>Esse ecossistema favorece soluções B2B com potencial de escala e forte alinhamento a ESG, produtividade e eficiência, muito atraentes para empresas internacionais e investidores estratégicos.</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "startups-1",
    titulo: "Startups de Lavras",
    miolo: (
      <div className="rv-miolo rv-startups">
        <Startup logo="gooxxy" nome="Gooxxy" quem="Fundador: Vinicius Abrahão" faz="Plataforma de inteligência em recommerce que devolve ao mercado alimentos próprios para consumo." importa="Combate o desperdício de alimentos e gera valor econômico, com forte apelo ESG." estagio="Scale-up (expansão nacional)" />
        <Startup logo="tbit" nome="Tbit" quem="Fundador: Igor Chalfoun" faz="Visão computacional e IA para análise automática de grãos, sementes, folhas e mudas." importa="Reduz a subjetividade e aumenta a precisão e a escala do controle de qualidade agrícola." estagio="Scale-up, em expansão" />
        <Startup logo="biomip" nome="Biomip Agentes Biológicos" quem="Fundador: Fábio Sidnei Corrêa" faz="Soluções de controle biológico para o Manejo Integrado de Pragas (MIP)." importa="Alinhamento forte à agricultura sustentável e à demanda global por menos químicos." estagio="Scale-up, em expansão" />
        <Startup logo="agscan" nome="AgScan" quem="Fundadores: Victor Velloce Ferreira e Custódio Freire (spin-off da Minas Verde)" faz="Tecnologias de monitoramento e sensores para otimizar a lavoura." importa="Agricultura orientada por dados, com ganho de eficiência e escala em várias culturas." estagio="Em operação, fase inicial" />
        <Startup logo="ceifa" nome="Ceifa" quem="Fundador: Prof. Fábio Moreira" faz="Máquinas agrícolas de precisão e soluções de mecanização." importa="Aproxima a pesquisa acadêmica da aplicação industrial em mecanização agrícola." estagio="Em operação" />
      </div>
    ),
  },
  {
    id: "startups-2",
    titulo: "Startups de Lavras (continuação)",
    miolo: (
      <div className="rv-miolo rv-startups">
        <Startup logo="arvore" nome="Árvore" quem="Fundadores: Rodrigo Gandia, Bruna Cavazza e Patrick Ederer" faz="Plataforma que conecta pesquisadores e empresas para colaboração científica e estatística." importa="Acelera parcerias de P&D e a transferência de conhecimento." estagio="Inicial" />
        <Startup logo="vaca-roxa" nome="Vaca Roxa" quem="Fundador: Roberto Valicheski" faz="Tecnologia para monitorar a qualidade do leite e a saúde do rebanho." importa="Impacto direto na produtividade leiteira, na rastreabilidade e no bem-estar animal." estagio="Inicial" />
        <Startup logo="gauss-fleet" nome="Gauss Fleet" quem="Fundadores: Alan Ribeiro, Alexandre Carvalho e Vinicius Callegari" faz="Telemetria avançada para gestão de frotas pesadas em logística e mineração." importa="Redução de custos, eficiência e sustentabilidade em operações de grande escala." estagio="Expansão, Série A" />
        <Startup logo="biominas" nome="Biominas" quem="Fundadora: Karla Teixeira" faz="Soluções biotecnológicas voltadas a métricas ESG e à regeneração ambiental." importa="Conecta a inovação em biotecnologia à sustentabilidade e à medição de impacto." estagio="Inicial" />
        <Startup logo="compilart" nome="Compilart Tecnologia" quem="Fundador: Mário Mesquita" faz="Software de gestão e automação para food service (restaurantes e bares)." importa="Produtividade, controle de custos e transformação digital no setor de alimentação." estagio="Em operação" />
      </div>
    ),
  },
  {
    id: "cenario-startups",
    titulo: "Por que esse cenário importa",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Por que esse cenário de startups importa</h3>
        <div className="rv-cols">
          <div>
            <p>As startups de Lavras refletem o posicionamento da cidade:</p>
            <Lista itens={["baseadas em ciência;", "voltadas ao mercado;", "alinhadas a ESG;", "profundamente ligadas ao futuro do alimento e à tecnologia aplicada."]} />
          </div>
          <div>
            <p>Para empresas internacionais, esse ecossistema oferece:</p>
            <Lista itens={["acesso a parceiros de inovação;", "oportunidades de aquisição e de desenvolvimento conjunto;", "projetos-piloto em ambiente real;", "talentos e tecnologias prontos para ganhar escala."]} />
          </div>
        </div>
        <Foto src="fadminas" alt="Três estudantes caminham pelo corredor da faculdade" legenda="Faculdade Adventista de Minas Gerais (Fadminas)" className="sangra fim cresce" />
      </div>
    ),
  },
  {
    id: "escolha-racional",
    titulo: "Uma escolha racional",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre rv-fundo-food">
        <h3 className="grande">Uma escolha racional para o investidor de longo prazo</h3>
        <ul className="rv-linhas largas"><li>Credibilidade sem excesso</li><li>Inovação sem especulação</li><li>Potencial de escala sem congestionamento</li><li>Qualidade humana sem ineficiência na operação</li></ul>
        <p className="rv-lead menor">Para empresas que querem participar da transformação dos sistemas alimentares globais, Lavras é uma escolha estratégica, com os pés no chão e voltada para o futuro.</p>
      </div>
    ),
  },
];
