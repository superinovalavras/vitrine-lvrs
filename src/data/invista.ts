/**
 * Conteudo da home (Invista), a pagina para empresas que se identificam com a
 * vocacao economica de Lavras. Aprovada em maquete em 05/10/2026.
 *
 * Fontes: o guia de investimento "Lavras — The Brazilian Capital of the Future
 * of Food" (fev/2026) e a base do Observatorio em
 * tech/observatorio/dados/lavras-em-numeros.md (IBGE, INEP, CAGED, 2022-2026).
 * Ao atualizar um numero, atualizar tambem a fonte no comentario ao lado.
 */
import type { VerticalId } from "@/data/verticais";
import agroSprayer from "@/assets/agro-sprayer.jpg";
import dairyFactory from "@/assets/dairy-factory.jpg";
import youxLab from "@/assets/youx-lab.jpg";
import aerialLavras from "@/assets/aerial-lavras.jpg";
import funilDam from "@/assets/funil-dam.jpg";
import aeroportoLavras from "@/assets/aeroporto-lavras.jpg";
import ipetech from "@/assets/ipetech.jpg";
import cidadePolo from "@/assets/cidade-polo.jpg";
import cidadeVida from "@/assets/cidade-vida.jpg";
import ufla from "@/assets/ufla.jpg";
import industria from "@/assets/bakery-production.jpg";
import casaCultura from "@/assets/culture-house.jpg";

type T = { pt: string; en: string };
/** Nome proprio (empresa, sigla) fica igual nos dois idiomas; o resto traduz. */
export type Texto = string | T;

/**
 * As tres portas da home. Desde 19/11/2026 a home fala de Lavras em geral: o
 * Sul de Minas (SRI) virou pagina em Ecossistema e o Pacto tem a sua.
 */
export type Porta = Extract<VerticalId, "agro" | "food" | "tech">;
export const PORTAS_ORDEM: Porta[] = ["agro", "food", "tech"];

export const HERO = {
  titulo: { pt: "Lavras, a capital brasileira do futuro do alimento.", en: "Lavras, the Brazilian capital of the future of food." } as T,
  enfase: { pt: "futuro do alimento", en: "future of food" } as T,
  lead: {
    pt: "Ciência, talento, logística e um governo que facilita. Um território pronto para empresas que querem crescer com a vocação da cidade.",
    en: "Science, talent, logistics and a government that makes things easier. A territory ready for companies that want to grow with the city's economic vocation.",
  } as T,
  pergunta: { pt: "Principais vocações", en: "Key economic vocations" } as T,
  /** Titulo da maquete v1, em linhas ("|"); as duas ultimas vao na cor do Agro. */
  linhas: { pt: "A capital|brasileira do|futuro do|alimento.", en: "The Brazilian|capital of|the future|of food." } as T,
  investir: { pt: "Quero investir", en: "I want to invest" } as T,
  conhecer: { pt: "Conhecer a cidade", en: "Discover the city" } as T,
  legenda: { pt: "Lavras, Sul de Minas", en: "Lavras, southern Minas Gerais" } as T,
  alt: { pt: "Lavras vista do alto ao entardecer", en: "Lavras from above at dusk" } as T,
};

/**
 * Painel das vocacoes da home (maquete v1, 08/12/2026): a frase em Anton fica
 * atras do objeto recortado, com o cartao creme ao lado. `ajuste` guarda as
 * posicoes que o Ramon acertou na maquete (--ax/--ay em %, --as escala).
 */
export type Vocacao = "agro" | "food" | "tech" | "turismo";
type Ajuste = { ax: number; ay: number; as: number };
export const VOCACOES: {
  id: Vocacao; rotulo: string; frase: T; longa?: boolean; texto: T; mini: { valor: Texto; legenda: T }[];
  objeto: string; alt: T; pagina: string; ajuste: { frase: Ajuste; objeto: Ajuste; texto: Ajuste };
}[] = [
  {
    id: "agro", rotulo: "Agro",
    frase: { pt: "Do Cerrado|ao celeiro|do mundo.", en: "From the|Cerrado to the|world's granary." },
    texto: {
      pt: "A ciência que tornou fértil o solo do Cerrado nasceu aqui, na antiga ESAL, hoje UFLA. Para insumos, máquinas, biológicos e agricultura de precisão, Lavras é laboratório e mercado ao mesmo tempo.",
      en: "The science that made the Cerrado's soil fertile was born here, at the former ESAL, now UFLA. For inputs, machinery, biologicals and precision farming, Lavras is both laboratory and market.",
    },
    mini: [] as { valor: Texto; legenda: T }[],
    objeto: "/inicio/obj-agro.webp", alt: { pt: "Muda de café saindo do torrão", en: "Coffee seedling growing from the soil" },
    pagina: "/por-que-lavras/agro",
    ajuste: { frase: { ax: -3.35, ay: 18.11, as: 1.117 }, objeto: { ax: 17.47, ay: 2.45, as: 1.187 }, texto: { ax: -0.25, ay: -11.74, as: 1 } },
  },
  {
    id: "food", rotulo: "Food",
    frase: { pt: "Muito além do|agronegócio.", en: "Far beyond|agribusiness." },
    texto: {
      pt: "A cadeia inteira do alimento: pesquisa, processamento, marca, logística e acesso a mercado. Laticínios funcionais, plant-based, panificação congelada, café especial e vinho de altitude.",
      en: "The entire food chain: research, processing, branding, logistics and market access. Functional dairy, plant-based, frozen bakery, specialty coffee and high-altitude wine.",
    },
    mini: [],
    objeto: "/inicio/obj-food.webp", alt: { pt: "Xícara de café com cerejas", en: "Cup of coffee with coffee cherries" },
    pagina: "/por-que-lavras/food",
    ajuste: { frase: { ax: -4.54, ay: 23.65, as: 1 }, objeto: { ax: -3.04, ay: 5.97, as: 0.875 }, texto: { ax: -0.64, ay: -7.76, as: 1 } },
  },
  {
    id: "tech", rotulo: "Tech", longa: true,
    frase: { pt: "A cidade que|constrói a|própria|tecnologia.", en: "The city|that builds|its own|technology." },
    texto: {
      pt: "Indústria de automação já instalada, startups que nascem da universidade e um governo que testa inovação com sandbox regulatório.",
      en: "Automation industry already in place, startups born at the university, and a government that tests innovation through a regulatory sandbox.",
    },
    mini: [],
    objeto: "/inicio/obj-tech.webp", alt: { pt: "Drone agrícola", en: "Agricultural drone" },
    pagina: "/por-que-lavras/tech",
    ajuste: { frase: { ax: -4.5, ay: 24.34, as: 1.181 }, objeto: { ax: 12.51, ay: 6.72, as: 1 }, texto: { ax: 0, ay: -20.22, as: 1 } },
  },
  {
    id: "turismo", rotulo: "Turismo", longa: true,
    frase: { pt: "Vem pela história.|Fica pela mesa.", en: "Come for the history.|Stay for the table." },
    texto: {
      pt: "Serra da Bocaina, represa do Funil, Estação Férrea, Igreja do Rosário e Casa de Cultura. Cidade média, com o campo logo ali.",
      en: "Serra da Bocaina, the Funil reservoir, the Railway Station, Rosário Church and the Cultural House. A mid-sized city with the countryside right next door.",
    },
    mini: [
      { valor: "14", legenda: { pt: "municípios vêm a Lavras comprar, estudar e resolver a vida", en: "municipalities come to Lavras to shop, study and get things done" } },
      { valor: { pt: "62,7%", en: "62.7%" }, legenda: { pt: "do PIB da microrregião passa pela cidade", en: "of the micro-region's GDP flows through the city" } },
    ],
    objeto: "/inicio/obj-turismo.webp", alt: { pt: "Vinho, queijo, pão e mel", en: "Wine, cheese, bread and honey" },
    pagina: "/viva-lavras/turismo",
    ajuste: { frase: { ax: -1.74, ay: 24.43, as: 1.08 }, objeto: { ax: -2.68, ay: 1.73, as: 0.957 }, texto: { ax: -1.65, ay: -17.63, as: 1 } },
  },
];

/** "cidade" e o fundo antes de escolher uma porta: Lavras vista do alto. */
export const FUNDO_HERO: Record<Porta | "cidade", string> = {
  cidade: "/fundos/fundo-pacto.jpg",
  agro: "/fundos/fundo-agro.jpg",
  food: "/fundos/fundo-food.jpg",
  tech: "/fundos/fundo-tech.jpg",
};

export interface DadosPorta {
  rotulo: T;
  resumo: T; // texto curto da porta no hero
  titulo: T;
  enfase: T;
  texto: T;
  mini: { valor: Texto; legenda: T }[];
  empresas: string[];
  empresasTitulo?: T;
  talento: Texto[];
  foto: string;
  legendaFoto: T;
  depoimento?: { texto: T; autor: T };
  lista: T[];
  listaTitulo: T;
}

export const PORTAS: Record<Porta, DadosPorta> = {
  agro: {
    rotulo: { pt: "Agro", en: "Agro" },
    resumo: { pt: "Insumos, máquinas, biológicos, agricultura de precisão", en: "Inputs, machinery, biologicals, precision farming" },
    titulo: { pt: "Do Cerrado ao celeiro do mundo.", en: "From the Cerrado to the world's granary." },
    enfase: { pt: "celeiro", en: "granary" },
    texto: {
      pt: "A ciência que tornou fértil o solo do Cerrado nasceu aqui, na antiga ESAL, hoje UFLA. Para empresas de insumos, máquinas, biológicos e agricultura de precisão, Lavras é laboratório e mercado ao mesmo tempo.",
      en: "The science that made the Cerrado's soil fertile was born here, at the former ESAL, now UFLA. For companies in inputs, machinery, biologicals and precision farming, Lavras is both laboratory and market.",
    },
    mini: [
      // CAGED: variacao do estoque da agropecuaria, jan-jul/2026
      { valor: { pt: "+6,6%", en: "+6.6%" }, legenda: { pt: "emprego formal na agropecuária em 2026, o que mais cresce", en: "formal jobs in agriculture in 2026, the fastest-growing sector" } },
      // UFLA, 2026/1
      { valor: { pt: "10,4 mil", en: "10.4k" }, legenda: { pt: "alunos de graduação na UFLA", en: "undergraduate students at UFLA" } },
    ],
    empresas: ["Tbit", "Biomip", "AgScan", "Ceifa", "Vaca Roxa", "Minas Verde"],
    talento: [
      { pt: "Agronomia", en: "Agronomy" }, { pt: "Zootecnia", en: "Animal Science" },
      { pt: "Engenharia Agrícola", en: "Agricultural Engineering" }, { pt: "Medicina Veterinária", en: "Veterinary Medicine" },
      { pt: "Unidade Embrapii Zetta/UFLA", en: "Embrapii Zetta/UFLA unit" }, "INCT Café", "LEMAF UFLA",
    ],
    foto: agroSprayer,
    legendaFoto: { pt: "Pulverização em lavoura", en: "Crop spraying" },
    lista: [
      { pt: "Cinturão do Alimento/Verde", en: "Food/Green Belt" },
      { pt: "Usina de Compostagem", en: "Composting Plant" },
      { pt: "Distritos industriais na BR-381", en: "Industrial districts on the BR-381" },
    ],
    listaTitulo: { pt: "Projetos e áreas", en: "Projects and areas" },
  },
  food: {
    rotulo: { pt: "Food", en: "Food" },
    resumo: { pt: "Laticínios, plant-based, café, panificação, bebidas", en: "Dairy, plant-based, coffee, bakery, beverages" },
    titulo: { pt: "Muito além do agronegócio.", en: "Far beyond agribusiness." },
    enfase: { pt: "agronegócio", en: "agribusiness" },
    texto: {
      pt: "A cadeia inteira do alimento: pesquisa, processamento, marca, logística e acesso a mercado. Laticínios funcionais, plant-based, panificação congelada, café especial e vinho de altitude já crescem daqui para o Brasil.",
      en: "The entire food chain: research, processing, branding, logistics and market access. Functional dairy, plant-based, frozen bakery, specialty coffee and high-altitude wine already grow from here to all of Brazil.",
    },
    mini: [
      // CAGED: saldo 2025 por grupamento (industria +322, o maior)
      { valor: "+322", legenda: { pt: "empregos na indústria em 2025, maior saldo entre os setores", en: "industry jobs in 2025, the largest net gain of any sector" } },
      { valor: "370 km", legenda: { pt: "de São Paulo, o maior mercado consumidor do país", en: "from São Paulo, Brazil's largest consumer market" } },
    ],
    empresas: ["Verde Campo", "Vida Veg", "Jeito Caseiro", "Doce Fruto", "Alma Gerais"],
    talento: [
      { pt: "Engenharia de Alimentos", en: "Food Engineering" }, { pt: "Nutrição", en: "Nutrition" },
      { pt: "Química", en: "Chemistry" }, { pt: "Gastronomia", en: "Gastronomy" },
      { pt: "CRAQC · Centro de Referência em Análise da Qualidade da Cachaça", en: "CRAQC · Reference Center for Cachaça Quality Analysis" },
    ],
    foto: dairyFactory,
    legendaFoto: { pt: "Verde Campo — indústria de laticínios", en: "Verde Campo — dairy manufacturing" },
    depoimento: {
      texto: {
        pt: "Escolhemos Lavras porque ela oferece algo raro: ciência aplicada, talento qualificado, custos competitivos e uma administração pública que entende o ritmo dos negócios.",
        en: "We chose Lavras because it offers something rare: applied science, qualified talent, competitive costs, and a public administration that understands the pace of business.",
      },
      autor: { pt: "Alvaro Gazolla, fundador da Vida Veg", en: "Alvaro Gazolla, founder of Vida Veg" },
    },
    lista: [
      { pt: "Blue Zone Lavras", en: "Blue Zone Lavras" },
      { pt: "Festival do Futuro do Alimento", en: "Future of Food Festival" },
      { pt: "Estação Férrea", en: "Railway Station" },
      { pt: "MBA em AgroFoodTech", en: "AgroFoodTech MBA" },
    ],
    listaTitulo: { pt: "Projetos do Pacto", en: "Pact projects" },
  },
  tech: {
    rotulo: { pt: "Tech", en: "Tech" },
    resumo: { pt: "Automação, software, startups, governo digital", en: "Automation, software, startups, digital government" },
    titulo: { pt: "A cidade que constrói a própria tecnologia.", en: "The city that builds its own technology." },
    enfase: { pt: "constrói", en: "builds" },
    texto: {
      pt: "Indústria de automação já instalada, startups que nascem da universidade e um governo que testa inovação com sandbox regulatório. Lavras forma quem constrói, dentro da Prefeitura e no ecossistema.",
      en: "Automation industry already in place, startups born at the university, and a government that tests innovation through a regulatory sandbox. Lavras trains the builders, inside City Hall and across the ecosystem.",
    },
    mini: [
      { valor: "CERNE 1", legenda: { pt: "certificação da incubadora Inbatec/UFLA", en: "certification of the Inbatec/UFLA incubator" } },
      { valor: "Embrapii", legenda: { pt: "unidade Zetta/UFLA de pesquisa com empresas", en: "Zetta/UFLA unit for research with companies" } },
    ],
    empresas: ["Magneti Marelli Cofap", "Gooxxy", "GaussFleet", "Compilart", "Árvore", "Biominas"],
    talento: [
      { pt: "Ciência da Computação", en: "Computer Science" }, { pt: "Sistemas de Informação", en: "Information Systems" },
      { pt: "Engenharias", en: "Engineering" }, "Ipêtech", "Área 506", "Hive", "NINE",
    ],
    foto: youxLab,
    legendaFoto: { pt: "YouX Lab — formação tecnológica de jovens", en: "YouX Lab — tech training for young people" },
    lista: [
      { pt: "Launch LVRS+ · pré-aceleração", en: "Launch LVRS+ · pre-acceleration" },
      { pt: "Lavras Lab · inovação pública", en: "Lavras Lab · public innovation" },
      { pt: "Observatório VDI · dados", en: "VDI Observatory · data" },
      { pt: "Sandbox Regulatório", en: "Regulatory Sandbox" },
      { pt: "Governo Digital", en: "Digital Government" },
    ],
    listaTitulo: { pt: "Programas e projetos", en: "Programs and projects" },
  },
};

export const NUMEROS: { valor: number; formato: "mil" | "bi" | "int" | "idh"; legenda: T; fonte: string }[] = [
  { valor: 111437, formato: "int", legenda: { pt: "habitantes", en: "inhabitants" }, fonte: "IBGE, 2026" },
  { valor: 238068, formato: "mil", legenda: { pt: "na região de influência (14 municípios)", en: "in the area of influence (14 municipalities)" }, fonte: "IBGE" },
  { valor: 3.92, formato: "bi", legenda: { pt: "PIB municipal", en: "municipal GDP" }, fonte: "IBGE, 2023" },
  { valor: 14735, formato: "int", legenda: { pt: "universitários na graduação", en: "undergraduate students" }, fonte: "INEP, 2024" },
  { valor: 6110, formato: "int", legenda: { pt: "unidades locais de empresas", en: "local business units" }, fonte: "CEMPRE, 2024" },
  { valor: 0.782, formato: "idh", legenda: { pt: "IDHM (alto)", en: "HDI (high)" }, fonte: "IBGE" },
];

/**
 * A cidade inteira, entre os numeros e as portas (pedido de 07/10/2026): agro,
 * food e tech sao as apostas, mas a economia de hoje e de servicos. A ordem e o
 * tamanho das pecas seguem o peso de cada uma (servicos = 57% do VAB em 2021).
 * Numeros de tech/observatorio/dados/lavras-em-numeros.md. Saude fica de fora
 * ate termos dado de polo regional de saude.
 */
/** `pagina`: a peca vira botao para ela (pedido de 19/11/2026; as demais ganham pagina depois). */
export const CIDADE: { id: string; titulo: T; valor?: Texto; legenda?: T; texto: T; fonte?: string; foto: string; alt: T; pagina?: string }[] = [
  {
    id: "polo",
    titulo: { pt: "Polo regional de comércio e serviços", en: "Regional hub for retail and services" },
    valor: { pt: "62,7%", en: "62.7%" },
    legenda: { pt: "do PIB da microrregião", en: "of the micro-region's GDP" },
    texto: {
      pt: "É em Lavras que 14 municípios vêm comprar, estudar e resolver a vida. Comércio e serviços somam 66% do emprego formal.",
      en: "Lavras is where 14 municipalities come to shop, study and get things done. Retail and services account for 66% of formal jobs.",
    },
    fonte: "IBGE, 2023 · CAGED, 2026",
    foto: cidadePolo,
    alt: { pt: "Lavras vista do alto", en: "Lavras from above" },
  },
  {
    id: "univ",
    titulo: { pt: "Cidade universitária", en: "University city" },
    valor: { pt: "1 em 8", en: "1 in 8" },
    legenda: { pt: "moradores é universitário", en: "residents is a university student" },
    texto: {
      pt: "UFLA, Unilavras, Fadminas e Fagammon: 62 cursos de graduação, e 2.675 alunos de pós só na UFLA.",
      en: "UFLA, Unilavras, Fadminas and Fagammon: 62 undergraduate programs, and 2,675 graduate students at UFLA alone.",
    },
    fonte: "INEP, 2024",
    foto: ufla,
    alt: { pt: "Estudantes no campus da UFLA", en: "Students on the UFLA campus" },
  },
  {
    id: "ind",
    titulo: { pt: "Indústria", en: "Industry" },
    valor: { pt: "6.115", en: "6,115" },
    legenda: { pt: "empregos industriais", en: "industrial jobs" },
    texto: { pt: "O setor que mais abriu vagas em 2025.", en: "The sector that added the most jobs in 2025." },
    fonte: "CAGED, 2026",
    foto: industria,
    alt: { pt: "Linha de produção em Lavras", en: "Production line in Lavras" },
  },
  {
    id: "tur",
    titulo: { pt: "Turismo e cultura", en: "Tourism and culture" },
    texto: {
      pt: "Serra da Bocaina, represa do Funil, Estação Férrea, Igreja do Rosário e Casa de Cultura.",
      en: "Serra da Bocaina, the Funil reservoir, the Railway Station, Rosário Church and the Cultural House.",
    },
    foto: casaCultura,
    pagina: "/viva-lavras/turismo",
    alt: { pt: "Casa de Cultura de Lavras", en: "Lavras Cultural House" },
  },
  {
    id: "vida",
    titulo: { pt: "Qualidade de vida", en: "Quality of life" },
    texto: {
      pt: "Cidade média, com o campo logo ali.",
      en: "A mid-sized city with the countryside right next door.",
    },
    foto: cidadeVida,
    alt: { pt: "Lavras entre o campo e a cidade", en: "Lavras between countryside and city" },
  },
];

export const ONDE: { titulo: T; texto: T; foto: string; link?: { url: string; rotulo: T } }[] = [
  {
    titulo: { pt: "Distritos industriais", en: "Industrial districts" },
    texto: {
      pt: "Três novos distritos projetados, com cerca de 110 hectares às margens da BR-381. A área pode ser doada ou concedida pela lei municipal.",
      en: "Three new planned districts, about 110 hectares along the BR-381. Land can be donated or granted under municipal law.",
    },
    foto: aerialLavras,
  },
  {
    titulo: { pt: "Parque tecnológico", en: "Technology park" },
    texto: {
      pt: "Ipêtech, o Parque Científico e Tecnológico de Lavras: incubação, validação e aceleração de negócios AgroFoodTech.",
      en: "Ipêtech, the Lavras Science and Technology Park: incubation, validation and acceleration of AgroFoodTech businesses.",
    },
    foto: ipetech,
    link: { url: "https://ipetech.ufla.br/", rotulo: { pt: "Conhecer o Ipêtech", en: "Visit Ipêtech" } },
  },
  {
    titulo: { pt: "Infraestrutura", en: "Infrastructure" },
    texto: {
      pt: "Água para 99,98% da população, coleta de esgoto em 96%, energia CEMIG, fibra óptica e 4G/5G.",
      en: "Water for 99.98% of the population, 96% sewage collection, CEMIG power, fiber optics and 4G/5G.",
    },
    foto: funilDam,
  },
  {
    titulo: { pt: "Aeroporto de Lavras", en: "Lavras Airport" },
    texto: {
      pt: "Aviação executiva na própria cidade. Para voos comerciais, Varginha fica a 90 km.",
      en: "Business aviation in the city itself. For commercial flights, Varginha is 90 km away.",
    },
    foto: aeroportoLavras,
  },
];

/** Desde 19/11/2026 so os quatro abaixo: os tributos dependem da reforma tributaria. */
export const INCENTIVOS: { nivel: T; titulo: T; texto: T }[] = [
  {
    nivel: { pt: "MUNICIPAL", en: "MUNICIPAL" },
    titulo: { pt: "Terreno em distrito industrial", en: "Land in an industrial district" },
    texto: { pt: "Doação ou concessão de área, com contrapartidas de infraestrutura: terraplenagem, vias e serviços.", en: "Donation or concession of land, with infrastructure support: earthworks, roads and services." },
  },
  {
    nivel: { pt: "MUNICIPAL", en: "MUNICIPAL" },
    titulo: { pt: "Licenciamento rápido", en: "Fast-track licensing" },
    texto: { pt: "Fast-track de licenças e aprovação de projetos, com um ponto único de entrada na Prefeitura.", en: "Fast-track permits and project approval, with a single point of entry at City Hall." },
  },
  {
    nivel: { pt: "INOVAÇÃO", en: "INNOVATION" },
    titulo: { pt: "Sandbox regulatório", en: "Regulatory sandbox" },
    texto: { pt: "Ambiente controlado para testar tecnologias e modelos de negócio com segurança jurídica.", en: "A controlled environment to test technologies and business models with legal certainty." },
  },
  {
    nivel: { pt: "INOVAÇÃO", en: "INNOVATION" },
    titulo: { pt: "Fundo e Conselho de Inovação", en: "Innovation Fund and Council" },
    texto: { pt: "Instrumentos da Lei de Inovação para apoiar projetos de inovação na cidade.", en: "Instruments of the Innovation Law to support innovation projects in the city." },
  },
];

export const PASSOS: { titulo: T; texto: T }[] = [
  { titulo: { pt: "Conversa estratégica", en: "Strategic conversation" }, texto: { pt: "Entendemos o modelo de negócio, o prazo e o perfil do investimento.", en: "We learn about your business model, timeline and investment profile." } },
  { titulo: { pt: "Avaliação de território e viabilidade", en: "Site and feasibility assessment" }, texto: { pt: "Áreas disponíveis, infraestrutura, incentivos, mão de obra e enquadramento regulatório.", en: "Available sites, infrastructure, incentives, workforce and regulatory framework." } },
  { titulo: { pt: "Visita e imersão no ecossistema", en: "Visit and ecosystem immersion" }, texto: { pt: "Encontros com universidades, empresas instaladas e áreas industriais.", en: "Meetings with universities, established companies and industrial areas." } },
  { titulo: { pt: "Estruturação e implantação", en: "Structuring and implementation" }, texto: { pt: "Apoio no licenciamento, nos incentivos, no recrutamento e na montagem da operação.", en: "Support with licensing, incentives, recruitment and setting up operations." } },
  { titulo: { pt: "Parceria de longo prazo", en: "Long-term partnership" }, texto: { pt: "Expansão, novos produtos e conexão com pesquisa aplicada.", en: "Expansion, new products and links to applied research." } },
];

/** Contato decidido em 05/10/2026. */
export const EMAIL_CONTATO = "superinovalavras@gmail.com";

/**
 * Revista da cidade (uma por ano). Enquanto o link nao chega, o botao aparece
 * como "em breve".
 */
export const REVISTA = { url: "/revista", titulo: "Revista da cidade" };

/** Contato do Atendimento (decisoes de 19/11/2026; a fase 7 completa). */
export const WHATSAPP = { numero: "5535988638608", exibicao: "+55 35 98863-8608" };
export const SECRETARIO = {
  nome: "Rodolfo Rosa Alvarenga",
  cargo: "Secretário de Desenvolvimento Econômico, Urbanismo e Inovação",
  foto: "/equipe/secretario.webp",
};

for (const v of VOCACOES) if (v.id !== "turismo") v.mini = PORTAS[v.id].mini;

/** Capa da pagina de cada vocacao (modelo food.html da maquete v1). */
export const CAPA_VOCACAO: Record<Porta, { imagem: string; alt: T; recorte: boolean }> = {
  agro: { imagem: "/inicio/obj-agro.webp", alt: { pt: "Muda de café saindo do torrão", en: "Coffee seedling growing from the soil" }, recorte: true },
  food: { imagem: "/inicio/capa-food.webp", alt: { pt: "Peça Food: xícara de café com cerejas", en: "Food piece: cup of coffee with coffee cherries" }, recorte: false },
  tech: { imagem: "/inicio/obj-tech.webp", alt: { pt: "Drone agrícola", en: "Agricultural drone" }, recorte: true },
};
