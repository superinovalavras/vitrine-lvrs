/**
 * Mapa dos atores do Vale dos Ipes (fase 3, 19/11/2026).
 *
 * Primeira versao, montada a partir da linha do tempo (src/data/milestones.ts):
 * os ambientes de inovacao e as instituicoes de ensino. Um pino por LOCAL
 * (campus ou endereco); dentro dele, os atores que funcionam ali.
 *
 * Coordenadas do OpenStreetMap (Nominatim). `aprox: true` = o pino marca o
 * campus, nao o predio exato. Ator sem local conhecido fica em SEM_LOCAL e
 * aparece so na lista, com "endereco a confirmar".
 *
 * Depois da fase A (banco): quem se cadastrar no Sistema Municipal de
 * Inovacao entra aqui quando o admin aprovar, com consentimento LGPD.
 * Empresas de base tecnologica entram por esse caminho.
 */

export type TipoAtor = "ensino" | "incubacao" | "hub" | "agencia" | "pesquisa" | "empresa";

export const TIPOS: { id: TipoAtor; rotulo: string; cor: string }[] = [
  { id: "ensino", rotulo: "Ensino superior", cor: "#94b338" },
  { id: "incubacao", rotulo: "Incubação e aceleração", cor: "#e66f11" },
  { id: "hub", rotulo: "Hubs de inovação", cor: "#b784d4" },
  { id: "agencia", rotulo: "Agências e NITs", cor: "#f2b84b" },
  { id: "pesquisa", rotulo: "Pesquisa e desenvolvimento", cor: "#7fb8e6" },
  { id: "empresa", rotulo: "Empresas de base tecnológica", cor: "#ffffff" },
];

export interface Ator {
  nome: string;
  tipo: TipoAtor;
  /** Ano de inauguracao ou fundacao, quando a linha do tempo diz. */
  desde?: string;
}

export interface Local {
  id: string;
  nome: string;
  lat: number;
  lng: number;
  aprox?: boolean;
  atores: Ator[];
}

export const LOCAIS: Local[] = [
  {
    id: "ufla", nome: "Campus da UFLA", lat: -21.2275, lng: -44.977, aprox: true,
    atores: [
      { nome: "Universidade Federal de Lavras (UFLA)", tipo: "ensino", desde: "1994" },
      { nome: "Núcleo de Inovação Tecnológica (NINTEC)", tipo: "agencia", desde: "2007" },
      { nome: "Agência de Inovação do Café (InovaCafé)", tipo: "agencia", desde: "2014" },
      { nome: "Agência de Inovação Zetta", tipo: "agencia", desde: "2020" },
      { nome: "Hub de Startups da UFLA (InovaHub)", tipo: "hub", desde: "2019" },
      { nome: "LEMAF: Laboratório de Ciência de Dados em Manejo Florestal", tipo: "pesquisa", desde: "2004" },
      { nome: "Unidade Embrapii Zetta/UFLA", tipo: "pesquisa", desde: "2020" },
      { nome: "Galax/Fundecc", tipo: "pesquisa", desde: "2020" },
    ],
  },
  {
    id: "inbatec", nome: "Inbatec", lat: -21.2304, lng: -44.9903,
    atores: [{ nome: "Incubadora de Empresas da UFLA (Inbatec)", tipo: "incubacao", desde: "2009" }],
  },
  {
    id: "unilavras", nome: "Unilavras", lat: -21.2461, lng: -44.9943, aprox: true,
    atores: [
      { nome: "Unilavras", tipo: "ensino", desde: "1969" },
      { nome: "Hub de Inovação Área 506", tipo: "hub", desde: "2022" },
    ],
  },
  {
    id: "fadminas", nome: "Fadminas", lat: -21.2467, lng: -44.9886, aprox: true,
    atores: [
      { nome: "Fadminas", tipo: "ensino", desde: "1981" },
      { nome: "Hub de Inovação NINE", tipo: "hub", desde: "2021" },
      { nome: "Hub de Tecnologia NET.USEB", tipo: "hub", desde: "2021" },
    ],
  },
  {
    id: "gammon", nome: "Instituto Gammon", lat: -21.2303, lng: -44.9966, aprox: true,
    atores: [
      { nome: "Instituto Presbiteriano Gammon / Fagammon", tipo: "ensino", desde: "1873" },
      { nome: "Hub de Inovação Hive", tipo: "hub", desde: "2022" },
      { nome: "Estúdio X", tipo: "hub", desde: "2024" },
    ],
  },
];

/** Atores da linha do tempo sem endereco confirmado: so na lista. */
export const SEM_LOCAL: Ator[] = [
  { nome: "IF Sul de Minas, Campus Lavras", tipo: "ensino", desde: "2023" },
  { nome: "Mansão Jardim", tipo: "hub", desde: "2023" },
  { nome: "Agência Rhizoma", tipo: "agencia", desde: "2022" },
];

/** Centro de Lavras, para abrir o mapa. */
export const CENTRO: [number, number] = [-21.2365, -44.988];
