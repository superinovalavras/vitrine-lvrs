/**
 * Trilha empreendedora de Lavras: a pagina /empreenda/trilha
 * (estrutura/empreenda.md, decidida pelo Ramon em 04/12/2026 a partir do
 * quadro do Cluster AgroFoodTech).
 *
 * A trilha comeca comum (sensibilizacao, educacao, ideacao), se divide em dois
 * caminhos (deeptech e startup) e volta a se juntar no Sandbox. Programa que
 * ainda nao existe entra com `emBreve: true`, de proposito: a pagina deixa as
 * lacunas do ecossistema a vista.
 *
 * Os links e as fotos estao sendo juntados pelo Ramon
 * (estrutura/checklist-fotos-e-links.pdf). Sem `link`, o card fica sem botao.
 * Esta lista vai para o admin quando ele existir (fase A).
 */

export type ProgramaEmpreenda = {
  id: string;
  nome: string;
  /** Uma ou duas frases: o que e e para quem e. */
  resumo?: string;
  /** Quem realiza. Instituicao, nunca nome de servidor. */
  realizacao?: string;
  /** Site oficial (abre em nova aba). */
  link?: string;
  /** Pagina deste site (ex.: /conexoes/sandbox). */
  interno?: string;
  /** Logo para fundo escuro (opcional). */
  logo?: string;
  /** Identidade do proprio programa (regra: cada iniciativa com as proprias cores).
   *  fundo = cor do card, texto = cor da letra, cor = destaque (botao, detalhe). */
  fundo?: string;
  texto?: string;
  cor?: string;
  /** Ainda nao existe: o card mostra "em breve". */
  emBreve?: boolean;
  visivel: boolean;
};

export type EtapaTrilha = {
  id: string;
  titulo: string;
  texto: string;
  programas: ProgramaEmpreenda[];
};

export type CaminhoTrilha = {
  id: "deeptech" | "startup";
  titulo: string;
  texto: string;
  etapas: EtapaTrilha[];
};

const p = (id: string, nome: string, extra: Partial<ProgramaEmpreenda> = {}): ProgramaEmpreenda => ({
  id, nome, visivel: true, ...extra,
});

/** Antes da bifurcacao: o caminho e o mesmo para todos. */
export const TRILHA_INICIO: EtapaTrilha[] = [
  {
    id: "sensibilizacao",
    titulo: "Sensibilização",
    texto: "O primeiro contato com inovação e empreendedorismo, em eventos abertos a toda a cidade.",
    programas: [
      p("tedx-lavras", "TEDx Lavras", { realizacao: "Organização local, com licença do TED", link: "https://www.ted.com/tedx/events/64614", fundo: "#000000", texto: "#ffffff", cor: "#E62B1E" }),
      p("startup-day", "Startup Day", { realizacao: "Sebrae, com a Prefeitura, o Vale dos Ipês e o Unilavras", link: "https://www.sympla.com.br/evento/startup-day-2026-lavras/3310743", fundo: "#005EB8", texto: "#ffffff", cor: "#8CC8FF" }),
      p("ipe-challenge", "Ipê Challenge", { realizacao: "Hubbi e Unilavras (Área 506)", link: "https://www.sympla.com.br/evento/ipe-challenge/1716482" }),
      p("wcd", "World Creativity Day", { realizacao: "World Creativity Organization, com programação local", link: "https://worldcreativityday.com", logo: "/iniciativas/wcd.webp", fundo: "#ffffff", texto: "#000000", cor: "#009bdb" }),
      p("senacx", "SenacX", { realizacao: "Senac Minas, unidade Lavras", link: "https://doity.com.br/senac-x", fundo: "#004587", texto: "#ffffff", cor: "#F7941D" }),
    ],
  },
  {
    id: "educacao",
    titulo: "Educação empreendedora",
    texto: "Formação para desenvolver o jeito empreendedor de pensar, da escola à universidade.",
    programas: [
      p("youx-lab", "YouX Lab", { realizacao: "YouX", link: "https://youxgroup.com.br/youx-lab/", logo: "/iniciativas/youx.svg", fundo: "#9E184B", texto: "#ffffff", cor: "#D2F301" }),
      p("jovens-em-acao", "Jovens em Ação", { realizacao: "Prefeitura de Lavras", ...{ fundo: "#003366", texto: "#ffffff", cor: "#FFD700" } }),
      p("zetta-lab", "Zetta Lab", { realizacao: "Agência Zetta/UFLA", fundo: "#005693", texto: "#ffffff", cor: "#80c39c" }),
      p("feira-eng-tec", "Feira de Engenharia e Tecnologia", { realizacao: "UFLA", fundo: "#005693", texto: "#ffffff", cor: "#80c39c" }),
    ],
  },
  {
    id: "ideacao",
    titulo: "Ideação",
    texto: "Da ideia ao primeiro modelo de negócio, em imersões curtas com mentoria.",
    programas: [
      p("bootcamp-ipestart", "Bootcamp IpêStart", { realizacao: "Ipêtech/UFLA", link: "https://ipetech.ufla.br/", ...{ logo: "/iniciativas/ipetech.webp", fundo: "#101a16", texto: "#f6f8f3", cor: "#c5e6a8" } }),
      p("startup-weekend", "Startup Weekend Lavras", { realizacao: "Techstars, com organização local", link: "https://www.techstars.com/communities/startup-weekend", fundo: "#0f4d2c", texto: "#ffffff", cor: "#7fd8a4" }),
    ],
  },
];

/** A bifurcacao. A faixa "Digital" do quadro ficou de fora. */
export const TRILHA_CAMINHOS: CaminhoTrilha[] = [
  {
    id: "deeptech",
    titulo: "Deeptech",
    texto: "Para negócios que nascem da pesquisa científica e dependem de tecnologia de ponta.",
    etapas: [
      {
        id: "dt-validacao", titulo: "Validação", texto: "Testar se a tecnologia tem mercado.",
        programas: [p("pre-incubacao", "Pré-incubação", { emBreve: true })],
      },
      {
        id: "dt-transferencia", titulo: "Transferência de tecnologia", texto: "Levar a pesquisa da universidade para o mercado.",
        programas: [p("conexao-ufla-mercado", "Conexão UFLA × Mercado", { realizacao: "Nintec/UFLA", fundo: "#005693", texto: "#ffffff", cor: "#80c39c" })],
      },
      {
        id: "dt-operacao", titulo: "Operação", texto: "Estruturar a empresa com apoio e espaço.",
        programas: [
          p("incubacao-inbatec", "Incubação Inbatec", {
            resumo: "Incubadora de empresas de base tecnológica da UFLA, com certificação CERNE 1. Mentorias, capacitações e espaço por 12 a 36 meses. Inscrições abertas o ano todo.",
            realizacao: "Inbatec/UFLA, no Ipêtech",
            link: "https://ipetech.ufla.br/ipe-tech/inba-tech/incubacao",
            ...{ logo: "/iniciativas/ipetech.webp", fundo: "#101a16", texto: "#f6f8f3", cor: "#c5e6a8" },
          }),
        ],
      },
    ],
  },
  {
    id: "startup",
    titulo: "Startup",
    texto: "Para negócios inovadores e escaláveis, de qualquer setor.",
    etapas: [
      {
        id: "st-validacao", titulo: "Validação", texto: "Provar o modelo de negócio com clientes reais.",
        programas: [
          p("launch", "Launch LVRS+", {
            resumo: "Pré-aceleração gratuita de startups: 14 semanas, até 10 equipes, aulas on-line e encontros presenciais no Coworking Unilavras.",
            realizacao: "Prefeitura de Lavras, em parceria com o RAJA",
            link: "https://launch.lvrs.com.br",
            logo: "/iniciativas/launch.png", fundo: "#05070A", texto: "#F5F8FB", cor: "#4C8AFF",
          }),
          p("avanca-cafe", "Avança Café", {
            resumo: "Pré-aceleração de startups e projetos da cadeia do café, com capacitações, mentorias e conexão com o mercado.",
            realizacao: "Embrapa Café, com execução do Ipêtech/UFLA",
            link: "https://ipetech.ufla.br/ipe-tech/avanca-cafe",
            logo: "/iniciativas/avanca-cafe.png", fundo: "#0B241E", texto: "#FFFFFF", cor: "#C9E86A",
          }),
        ],
      },
      {
        id: "st-operacao", titulo: "Operação", texto: "Acelerar a empresa que já funciona.",
        programas: [
          p("seed", "Seed", {
            resumo: "Programa estadual de aceleração de startups. Em Lavras, a execução é da UFLA, pela mesorregião do Campo das Vertentes.",
            realizacao: "Governo de Minas, com execução da UFLA",
            fundo: "#005693", texto: "#ffffff", cor: "#80c39c",
          }),
        ],
      },
    ],
  },
];

/** Depois que os caminhos se juntam. */
export const TRILHA_FIM: EtapaTrilha[] = [
  {
    id: "validacao-avancada",
    titulo: "Atração, diversificação e validação avançada",
    texto: "Testar a solução na cidade real, com segurança e acompanhamento.",
    programas: [
      p("sandbox", "Sandbox Lavras", {
        resumo: "A empresa testa uma solução em Lavras, com regras próprias e acompanhamento da Prefeitura.",
        realizacao: "Prefeitura de Lavras",
        interno: "/conexoes/sandbox",
        logo: "/marca/sandbox-branco.webp", fundo: "#0e3d47", texto: "#ffffff", cor: "#1b8fa8",
      }),
    ],
  },
  {
    id: "tracao",
    titulo: "Tração e escala",
    texto: "Crescer, vender para grandes clientes e chegar a outros mercados.",
    programas: [
      p("gov-inovador", "Open innovation Gov Inovador", { realizacao: "Prefeitura de Lavras", emBreve: true }),
      p("agroinova", "Open innovation AgroInova", { realizacao: "Prefeitura de Lavras", emBreve: true }),
      p("residencia-ipetech", "Residência Ipêtech", {
        resumo: "Empresas de base tecnológica instalam a área de P&D no parque tecnológico da UFLA, com acesso a laboratórios e salas.",
        realizacao: "Ipêtech/UFLA",
        link: "https://ipetech.ufla.br/ipe-tech/residencia",
        ...{ logo: "/iniciativas/ipetech.webp", fundo: "#101a16", texto: "#f6f8f3", cor: "#c5e6a8" },
      }),
      p("internacionalizacao", "Programa de internacionalização", { emBreve: true }),
      p("rodadas", "Rodadas de negócio", { emBreve: true }),
    ],
  },
];
