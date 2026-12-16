import { Barras, Conferir, Ficha, Foto, Imagem, Lista, Numeros, type Pagina } from "../pecas";

/** Capitulo 5, segunda parte: "Sobre Lavras" (dados) e o ecossistema do alimento. */
export const CAP5B: Pagina[] = [
  {
    id: "sobre-lavras",
    titulo: "Sobre Lavras",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-agro">
        <h3 className="grande">Sobre Lavras</h3>
        <div className="rv-cols">
          <p>Uma universidade federal com reconhecimento acadêmico internacional, uma base produtiva consolidada, infraestrutura logística eficiente, estabilidade institucional e uma visão de longo prazo bem definida, construída em conjunto por governo, academia e setor privado: Lavras reúne condições raras na América Latina.</p>
          <p>As próximas páginas apresentam Lavras como um território pronto para receber empresas que queiram operar, inovar e crescer no ecossistema global do alimento.</p>
        </div>
        <Numeros itens={[
          ["111.437", "habitantes (estimativa do IBGE, 2026)"], ["564,7 km²", "de área territorial"],
          ["R$ 3,92 bi", "de PIB municipal (IBGE, 2023)"], ["R$ 37.387", "de PIB por habitante (IBGE, 2023)"],
          ["0,782", "de IDH, considerado alto (2010)"], ["Polo regional", "de serviços, ensino superior, indústria e agroalimento"],
        ]} />
        <p>Lavras tem papel central no Sul de Minas, como polo de serviços qualificados, formação de talentos e articulação econômica dos municípios vizinhos.</p>
      </div>
    ),
  },
  {
    id: "estrategia-territorial",
    titulo: "Visão, governança e estratégia",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre rv-fundo-turismo">
        <h3>Visão de futuro, governança e estratégia territorial</h3>
        <p className="rv-lead menor">Lavras adotou uma visão estratégica clara: tornar-se referência nacional e internacional no futuro do alimento, integrando produção sustentável, ciência aplicada, indústria, inovação e novos modelos de negócio.</p>
        <section>
          <p>Essa visão se concretiza no Lavras+ (Pacto Lavras pela Inovação), uma iniciativa de governança colaborativa que conecta:</p>
          <ul className="rv-quatro"><li>Governo municipal</li><li>Universidade Federal de Lavras</li><li>Empresas locais, nacionais e internacionais</li><li>Ecossistema de inovação e startups</li></ul>
        </section>
        <div className="rv-cols">
          <div>
            <p>Como a governança funciona:</p>
            <Lista itens={["modelo de quádrupla hélice (governo, academia, empresas e sociedade);", "agenda guiada por projetos estratégicos e entregas concretas;", "foco em atração de investimentos, inovação aplicada e desenvolvimento econômico sustentável."]} />
          </div>
          <p>Esse modelo reduz o risco institucional e aumenta a previsibilidade para as empresas que se instalam na cidade.</p>
        </div>
      </div>
    ),
  },
  {
    id: "economia",
    titulo: "Economia e indústria",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-agro">
        <h3>Desenvolvimento econômico e ambiente de negócios</h3>
        <p>Lavras tem uma economia diversificada e resiliente, ancorada em serviços qualificados e indústria, apoiada em educação, pesquisa e inovação, e não apenas na produção primária.</p>
        <section>
          <p><em>Composição do PIB (2021)</em></p>
          <Barras itens={[["Comércio e serviços", 76.43, "76,43%"], ["Indústria", 17.99, "17,99%"], ["Agropecuária", 5.58, "5,58%"]]} />
        </section>
        <div className="rv-cols">
          <div>
            <h4>Base industrial instalada</h4>
            <p>Lavras abriga indústrias relevantes, sobretudo nos setores automotivo e agroalimentar:</p>
            <Ficha itens={[["Comau do Brasil", <Conferir>4.885 empregos</Conferir>], ["Magneti Marelli Cofap", <Conferir>1.900 empregos</Conferir>], ["TRW Automotive", <Conferir>738 empregos</Conferir>]]} />
          </div>
          <div>
            <h4>Expansão industrial planejada</h4>
            <Lista itens={["Três novos distritos industriais em desenvolvimento", "Cerca de 110 hectares disponíveis ao longo da BR-381", "Projetos em fase de licenciamento e atração ativa de investidores"]} />
            <p>Essa expansão reforça a capacidade de Lavras de receber investimentos industriais de médio e grande porte.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "ufla",
    titulo: "Educação, ciência e UFLA",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Educação, ciência e formação de talentos</h3>
        <p className="rv-lead menor">A Universidade Federal de Lavras (UFLA) é o principal ativo estratégico de Lavras e uma de suas maiores vantagens competitivas.</p>
        <div className="rv-cols">
          <Lista itens={["Entre as melhores universidades do Brasil e da América Latina", "Excelência internacional em agronomia, ciências agrárias, zootecnia, engenharia de alimentos e biotecnologia"]} />
          <div>
            <p>Impacto econômico e estratégico:</p>
            <Lista itens={["centenas de profissionais altamente qualificados formados a cada ano;", "tradição em pesquisa aplicada e transferência de tecnologia;", "parcerias ativas com empresas e setores produtivos."]} />
          </div>
        </div>
        <Foto src="ipetech" alt="Prédio do Ipêtech sob céu azul" legenda="Parque Científico e Tecnológico de Lavras, Ipêtech" className="sangra baixo cresce" />
        <p><em>A UFLA faz de Lavras uma economia baseada em conhecimento, o que reduz o custo de contratação, aumenta a produtividade e permite inovar continuamente.</em></p>
      </div>
    ),
  },
  {
    id: "logistica",
    titulo: "Infraestrutura e logística",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-food">
        <h3 className="grande">Infraestrutura e logística</h3>
        <section>
          <p>Lavras está no principal eixo logístico do Sudeste, com acesso direto a:</p>
          <Numeros itens={[["47%", "da população brasileira"], ["54%", "do consumo nacional"], ["60%", "da produção industrial do país"]]} />
        </section>
        <div className="rv-cols">
          <div>
            <h4>Distâncias por estrada</h4>
            <Ficha itens={[["Varginha", "90 km"], ["Pouso Alegre", "180 km"], ["Belo Horizonte", "230 km"], ["São Paulo", "370 km"], ["Rio de Janeiro", "450 km"]]} />
          </div>
          <div>
            <h4>Aeroportos</h4>
            <Ficha itens={[[<>Lavras (<Conferir>SBSL</Conferir>)</>, "aviação executiva"], ["Varginha (SBVG)", "90 km"], ["Confins (CNF)", "270 km"], ["Viracopos (VCP)", "380 km"], ["Guarulhos (GRU)", "400 km"]]} />
          </div>
        </div>
        <div className="rv-cols">
          <div>
            <h4>Rodovias</h4>
            <Lista itens={["BR-381 (Fernão Dias): principal corredor entre Belo Horizonte e São Paulo", "BR-265: integração regional", "Custo logístico até 18% menor que o de regiões do interior sem corredores federais (CNT)"]} />
          </div>
          <div>
            <h4>Ferrovia</h4>
            <Lista itens={[<>Entroncamento da malha da <Conferir>MRS Logística</Conferir></>, "Potencial para operação intermodal, com redução de custos e de emissões"]} />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "qualidade-de-vida",
    titulo: "Infraestrutura urbana e qualidade de vida",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre cor-turismo">
        <section>
          <h3>Infraestrutura urbana</h3>
          <Barras itens={[["Abastecimento de água", 99.98, "99,98%"], ["Coleta de esgoto", 96.19, "96,19%"], ["Tratamento de esgoto", 74.56, "74,56%"]]} />
          <div className="rv-cols">
            <Lista itens={["Energia: CEMIG", "Telecomunicações: fibra óptica e 4G/5G", "Perdas na distribuição de água: 28,1% (abaixo da média nacional)"]} />
            <p>Essa infraestrutura dá segurança à operação das empresas e boas condições de vida a quem trabalha nelas.</p>
          </div>
        </section>
        <section>
          <h3>Qualidade de vida, segurança e retenção de talentos</h3>
          <p>Lavras une vida urbana em escala humana e serviços públicos estruturados.</p>
          <div className="rv-cols">
            <div>
              <h4>Segurança</h4>
              <Lista itens={["Entre as cidades mais seguras de Minas Gerais", "Taxa de homicídios: 6,1 por 100 mil habitantes"]} />
              <h4>Saúde</h4>
              <Lista itens={["Rede estruturada de hospitais, clínicas, pronto atendimento e atenção primária"]} />
            </div>
            <div>
              <h4>Educação básica e indicadores sociais</h4>
              <Ficha itens={[["IDEB, anos iniciais", "6,5"], ["IDEB, anos finais", "5,5"], ["IDH (2010)", "0,782"], ["IDH renda", "0,742"], ["IDH longevidade", "0,854"], ["IDH educação", "0,757"]]} />
            </div>
          </div>
          <p>Esses indicadores reduzem a rotatividade, aumentam a retenção de talentos e tornam a cidade mais atraente para profissionais qualificados no longo prazo.</p>
        </section>
      </div>
    ),
  },
  {
    id: "incentivos",
    titulo: "Ambiente regulatório e incentivos",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre rv-fundo-agro">
        <h3 className="grande">Ambiente regulatório e acesso ao governo</h3>
        <p className="rv-lead menor">Lavras se destaca por um ambiente institucional acessível e funcional.</p>
        <div className="rv-cols">
          <div>
            <h4>Incentivos municipais</h4>
            <Lista itens={[<><Conferir>Lei Municipal de Desenvolvimento Econômico (2023)</Conferir></>, "Licenciamento e aprovação de projetos com tramitação rápida"]} />
            <p>Há possibilidade de:</p>
            <Lista itens={["redução ou isenção temporária de IPTU, ITBI e ISS;", "doação ou concessão de terrenos em distritos industriais;", "contrapartidas em infraestrutura (terraplanagem, acessos e serviços)."]} />
          </div>
          <div>
            <h4>Incentivos estaduais</h4>
            <Lista itens={["Programas de desenvolvimento de Minas Gerais (SEDE-MG)", "Regimes especiais de ICMS", "Apoio a projetos industriais e voltados à exportação"]} />
          </div>
        </div>
        <p className="rv-lead menor">O acesso direto a quem decide e as soluções sob medida reduzem de forma significativa o risco de implantação.</p>
      </div>
    ),
  },
  {
    id: "plataforma-do-alimento",
    titulo: "Da produção à inovação",
    miolo: (
      <div className="rv-miolo rv-ladeada">
        <div>
          <h3>Lavras como plataforma do alimento: da produção à inovação</h3>
          <p className="rv-lead menor">Lavras não se apresenta como cidade do alimento só no discurso.</p>
          <p>Sua relevância vem de um ecossistema concreto e em operação, que integra produção, processamento, ciência, logística e acesso a mercados em um território compacto e eficiente.</p>
          <p>Em vez de uma cadeia agroalimentar fragmentada, Lavras funciona como uma plataforma do alimento, capaz de apoiar empresas em várias etapas da cadeia de valor: do fornecimento de matéria-prima à fabricação avançada, ao desenvolvimento de produtos, à conformidade regulatória, à marca e à distribuição nacional.</p>
        </div>
        <Foto src="doce-fruto" alt="Produtor sorri com uma embalagem do café Doce Fruto" legenda="Café Doce Fruto" />
      </div>
    ),
  },
  {
    id: "ecossistema",
    titulo: "Um ecossistema do alimento consolidado",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre">
        <section>
          <h3>Um ecossistema do alimento consolidado</h3>
          <p>O ecossistema do alimento em Lavras se apoia em três pilares complementares.</p>
        </section>
        <section className="cor-tech">
          <h4 className="pilar">Ciência e pesquisa aplicada</h4>
          <div className="rv-cols">
            <div>
              <p>Puxada principalmente pela UFLA, a cidade concentra conhecimento profundo em:</p>
              <Lista itens={["ciência e engenharia de alimentos;", "tecnologia de laticínios e fermentação;", "produtos de base vegetal e alimentos funcionais;", "controle de qualidade, segurança dos alimentos e rastreabilidade;", "sistemas agrícolas sustentáveis e regenerativos."]} />
            </div>
            <p>Essa base científica permite às empresas operar perto da pesquisa, dos testes e dos talentos, encurtando os ciclos de inovação e reduzindo a dependência de metrópoles distantes.</p>
          </div>
        </section>
        <section className="cor-food">
          <h4 className="pilar">Capacidade industrial em alimentos</h4>
          <div className="rv-cols">
            <div>
              <p>Lavras abriga uma concentração crescente de empresas de alimentos, de portes e níveis de sofisticação variados, sobretudo em:</p>
              <Lista itens={["laticínios e alimentos funcionais;", "produtos de base vegetal e proteínas alternativas;", "alimentos prontos e processados."]} />
            </div>
            <div>
              <p>O ambiente industrial local favorece:</p>
              <Lista itens={["a conformidade com as normas sanitárias e regulatórias nacionais;", "modelos de produção com escala;", "a integração às redes logísticas nacionais."]} />
            </div>
          </div>
          <p>Essa base instalada mostra que Lavras não é um ambiente experimental, e sim um lugar comprovado para fabricar alimentos.</p>
        </section>
      </div>
    ),
  },
  {
    id: "prova-de-maturidade",
    titulo: "Acesso a mercados e prova de maturidade",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="padaria-massa" alt="Funcionária trabalha a massa em uma indústria de panificados" legenda="Jeito Caseiro, fabricante de panificados congelados" className="sangra topo alto cresce" />
        <section className="cor-agro">
          <h4 className="pilar">Acesso a mercados e distribuição</h4>
          <div className="rv-cols">
            <div>
              <p>No principal corredor logístico do Sudeste, Lavras dá acesso eficiente a:</p>
              <Lista itens={["grandes mercados consumidores (São Paulo, Rio de Janeiro e Belo Horizonte);", "redes nacionais de varejo;", "food service e mercado institucional."]} />
            </div>
            <div>
              <p>Para as empresas de alimentos, isso se traduz em:</p>
              <Lista itens={["custos logísticos menores;", "entregas mais rápidas;", "posição competitiva nos mercados B2C e B2B."]} />
            </div>
          </div>
        </section>
        <p>A escala de Lavras permite operar perto do consumidor com menos complexidade e custos menores do que nas grandes regiões metropolitanas.</p>
        <p className="rv-lead menor">A presença de empresas de alimentos conhecidas em todo o país confirma a capacidade da cidade de receber e sustentar negócios movidos a inovação.</p>
      </div>
    ),
  },
  {
    id: "empresas",
    titulo: "Empresas de alimentos instaladas",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3>Empresas de alimentos instaladas</h3>
        <ul className="rv-empresas">
          <li><Imagem src="/revista/logo-verde-campo.webp" alt="Verde Campo" /><p>Referência nacional em laticínios funcionais e pioneira em iogurtes e queijos sem lactose, opera com processos industriais avançados e padrões regulatórios rigorosos.</p></li>
          <li><Imagem src="/revista/logo-vida-veg.webp" alt="Vida Veg" /><p>Uma das principais empresas brasileiras de alimentos de base vegetal, especializada em queijos veganos e alternativas aos laticínios, com distribuição nacional e marca forte.</p></li>
          <li><Imagem src="/revista/logo-jeito-caseiro.webp" alt="Jeito Caseiro" /><p>Produtora em grande escala de alimentos prontos e congelados, abastece mercados regionais e nacionais com logística e operação industrial estruturadas.</p></li>
        </ul>
        <div className="rv-par cresce">
          <Foto src="jeito-caseiro" alt="Fábrica da Jeito Caseiro vista do alto, com caminhão" />
          <Foto src="vida-veg" alt="Apresentação da Vida Veg em um evento" />
        </div>
        <div className="rv-cols">
          <div>
            <p>Juntas, essas empresas mostram que Lavras sustenta:</p>
            <Lista itens={["desenvolvimento de alimentos voltado à inovação;", "escala industrial;", "confiabilidade regulatória;", "atração e retenção de talentos."]} />
          </div>
          <p>Elas também servem de âncora para a chegada de fornecedores, prestadores de serviço, startups e novos negócios do alimento.</p>
        </div>
      </div>
    ),
  },
  {
    id: "depoimento",
    titulo: "Da cidade à plataforma",
    miolo: (
      <div className="rv-miolo compacta rv-ladeada larga rv-fundo-turismo">
        <div>
          <h3>Da cidade à plataforma</h3>
          <p>O que diferencia Lavras não é uma única empresa, setor ou política. É a convergência de ciência e talento, capacidade industrial, eficiência logística e acesso às instituições.</p>
          <p>Essa convergência permite que Lavras funcione como plataforma de lançamento, teste e expansão para empresas alinhadas à agenda do futuro do alimento.</p>
          <blockquote className="fala">“Escolhemos Lavras porque ela oferece algo raro: ciência aplicada, talento qualificado, custos competitivos e uma administração pública que entende o ritmo dos negócios.”</blockquote>
          <p className="rv-assina"><b>Álvaro Gazolla</b>Fundador da Vida Veg</p>
          <p>Essa experiência reflete a maturidade do ecossistema de Lavras para empresas de alimentos inovadoras: não é um caso isolado, mas a expressão de um ecossistema mais amplo e estruturado.</p>
        </div>
        <Foto src="alvaro" alt="Álvaro Gazolla segura uma garrafa da Vida Veg" legenda="Álvaro Gazolla, fundador da Vida Veg" />
      </div>
    ),
  },
];
