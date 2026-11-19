/**
 * Linha do tempo do Vale dos Ipes, 1873 -> 2040 (fase 3, 19/11/2026).
 *
 * Fonte: apresentacao "Milestones · Vale dos Ipes FINAL" (constante STOPS do
 * script; categorias em CAT). As fotos em /public/milestones/ vem da versao
 * anterior desta lista (slides do Webinar RCD, set/2026) e ficaram nos marcos
 * correspondentes; marco novo entra sem foto. Ingles: o que ja havia; os
 * marcos novos ficam em portugues ate a fase 9 (traducoes).
 *
 * Nao entram nomes de servidores publicos (Orientacao 001/2026/CTTC). Alysson
 * Paolinelli e Alfredo Scheid ficam: sao figuras historicas, nao servidores atuais.
 */

export type Categoria = "edu" | "amb" | "prog" | "com" | "pol" | "fut";

/** As 6 categorias da apresentacao. Cores para fundo escuro, a partir da paleta do Vale dos Ipes. */
export const CATEGORIAS: { id: Categoria; rotulo: { pt: string; en: string }; cor: string }[] = [
  { id: "edu", rotulo: { pt: "Educação e ciência", en: "Education and science" }, cor: "#94b338" },
  { id: "amb", rotulo: { pt: "Ambientes de inovação", en: "Innovation environments" }, cor: "#e66f11" },
  { id: "prog", rotulo: { pt: "Programas e eventos", en: "Programs and events" }, cor: "#f2b84b" },
  { id: "com", rotulo: { pt: "Comunidades", en: "Communities" }, cor: "#b784d4" },
  { id: "pol", rotulo: { pt: "Políticas e governança", en: "Policy and governance" }, cor: "#7fb8e6" },
  { id: "fut", rotulo: { pt: "Próximo passo", en: "Next step" }, cor: "#ffffff" },
];

export interface Marco {
  ano: string;
  texto: { pt: string; en: string };
  cat: Categoria;
  img?: string;
  destaque?: boolean;
  /** Os 3 capitulos da apresentacao: o primeiro marco do ano leva o titulo do capitulo. */
  capitulo?: { titulo: string; texto: string };
}

export interface Era {
  id: string;
  rotulo: { pt: string; en: string };
  de: number;
  ate: number;
}

export const ERAS: Era[] = [
  { id: "raizes", rotulo: { pt: "As raízes", en: "The roots" }, de: 1873, ate: 1969 },
  { id: "cerrado", rotulo: { pt: "A revolução do Cerrado", en: "The Cerrado revolution" }, de: 1970, ate: 2004 },
  { id: "inovacao", rotulo: { pt: "Nasce o ecossistema", en: "The ecosystem is born" }, de: 2005, ate: 2017 },
  { id: "rede", rotulo: { pt: "A rede se forma", en: "The network takes shape" }, de: 2018, ate: 2022 },
  { id: "pacto", rotulo: { pt: "Rumo ao Pacto", en: "Towards the Pact" }, de: 2023, ate: 2026 },
  { id: "futuro", rotulo: { pt: "Próximo passo", en: "Next step" }, de: 2027, ate: 2040 },
];

const m = (
  ano: string, cat: Categoria, pt: string, en: string,
  img?: string, destaque?: boolean, capitulo?: Marco["capitulo"],
): Marco => ({
  ano,
  cat,
  texto: { pt, en },
  img: img ? `/milestones/${img}.webp` : undefined,
  destaque,
  capitulo,
});

export const MARCOS: Marco[] = [
  m("1873", "edu", "Inauguração do Instituto Gammon", "Instituto Gammon opens", "gammon", false),
  m("1908", "edu", "Fundação da Escola Agrícola de Lavras", "Lavras Agricultural School is founded", "escola-agricola", true),
  m("1921", "prog", "Realização da 1ª Exposição Nacional do Milho", "1st National Corn Exhibition", "expo-milho", false),
  m("1922", "prog", "Realização da 1ª Exposição Agropecuária de Minas Gerais", "1st Minas Gerais Agricultural Exhibition", "expo-agro", false),
  m("1938", "edu", "Escola Superior de Agricultura de Lavras – ESAL", "ESAL, the Lavras Higher School of Agriculture, is created", "esal", false),
  m("1959", "edu", "Alysson Paolinelli forma-se e torna-se professor da ESAL", "Alysson Paulinelli graduates and becomes an ESAL professor", "paulinelli", false),
  m("1961", "edu", "Alfredo Scheid forma-se e torna-se professor da ESAL", "Alfredo Scheid Lopes graduates and becomes an ESAL professor", "scheid", false),
  m("1963", "pol", "Federalização da ESAL", "ESAL becomes a federal school", "federalizacao", false),
  m("1969", "edu", "Inauguração da Unilavras", "Unilavras opens", "unilavras", false),
  m("1971", "pol", "Alysson Paolinelli assume a Secretaria de Agricultura de MG e cria incentivos e inovações tecnológicas que levam o estado a se tornar o maior produtor de café do Brasil", "Paulinelli heads the Minas Gerais Agriculture Department and creates incentives that make the state Brazil's largest coffee producer", "cafe-1971", false),
  m("1975", "edu", "Uma das maiores conquistas agrícolas do século 20: os professores Alfredo e Alysson estabelecem estratégias de manejo da fertilidade dos solos no Cerrado", "One of the 20th century's great agricultural feats: ESAL science makes the Cerrado soil fertile", "cerrado", true),
  m("1981", "edu", "Inauguração da Fadminas", "Fadminas opens", "fadminas", false),
  m("1994", "edu", "Criação da UFLA", "UFLA is created", "ufla", true),
  m("2004", "amb", "Inauguração do Laboratório de Ciência de Dados em Manejo Florestal – LEMAF/UFLA", "Forest Management Data Science Lab — LEMAF/UFLA", "lemaf", false),
  m("2005", "amb", "Projeto do Parque Científico e Tecnológico de Lavras", "Lavras Science and Technology Park project", "parque", false),
  m("2007", "amb", "Inauguração do Núcleo de Inovação Tecnológica da UFLA – NINTEC", "UFLA Technology Innovation Office — NINTEC", "nintec", false),
  m("2008", "prog", "Lançamento do Programa de Incentivo à Inovação – PII", "Innovation Incentive Program — PII", "pii", false),
  m("2009", "amb", "Inauguração da Incubadora de Empresas da UFLA – Inbatec", "UFLA Business Incubator — Inbatec", "inbatec", false),
  m("2011", "pol", "Criação do Sistema Municipal de Ciência, Tecnologia, Inovação, Empreendedorismo e Ensino Superior", "Municipal System for Science, Technology, Innovation, Entrepreneurship and Higher Education", "sistema-2011", false),
  m("2014", "pol", "Nomeação do Ecossistema de Inovação e Empreendedorismo de Lavras como Vale dos Ipês", "Lavras' innovation and entrepreneurship ecosystem is born: Vale dos Ipês", "vale-ipes", true, { titulo: "Nasce o nome Vale dos Ipês", texto: "O ecossistema que Lavras constrói desde 1873 passa a ter nome, identidade e rede." }),
  m("2014", "amb", "Inauguração da Agência de Inovação do Café – InovaCafé", "Coffee Innovation Agency — InovaCafé", "inovacafe", false),
  m("2014", "prog", "1º Startup Weekend Lavras", "1st Startup Weekend Lavras", "sw1", false),
  m("2014", "pol", "Implementação do Cadastro Ambiental Rural – CAR em parceria com a UFLA", "Rural Environmental Registry — CAR, in partnership with UFLA", "car", false),
  m("2016", "prog", "Inauguração do Empreende UFLA e do Programa Startup CIM", "Empreende UFLA and the Startup CIM Program", "empreende", false),
  m("2017", "prog", "Atuação de Agentes de Inovação do Minas Digital", "Minas Digital innovation agents", "minas-digital", false),
  m("2017", "prog", "2º Startup Weekend Lavras", "2nd Startup Weekend Lavras", "sw2", false),
  m("2018", "prog", "Primeiro programa de pré-aceleração do Vale dos Ipês – Lemonade Ultra", "First Vale dos Ipês pre-acceleration — Lemonade Ultra", "lemonade", false),
  m("2018", "prog", "3º Startup Weekend Lavras", "3rd Startup Weekend Lavras", "sw3", false),
  m("2018", "prog", "Execução do TEDxUFLA", "TEDxUFLA", "tedxufla", false),
  m("2018", "com", "Inauguração da Comunidade Mulheres Empreendedoras de Lavras – MEL", "Lavras Women Entrepreneurs community — MEL", "mel", false),
  m("2018", "com", "Inauguração da Comunidade de Desenvolvedores – GDG Lavras", "Developer community — GDG Lavras", "gdg", false),
  m("2019", "amb", "Inauguração do Hub de Startups da UFLA – InovaHub", "UFLA Startup Hub — InovaHub", "inovahub", false),
  m("2019", "prog", "Primeiro programa temático de pré-aceleração do Vale dos Ipês – Avança Café, e maior hackathon do café do mundo", "Avança Café and Coffeethon: the world's largest coffee hackathon", "avanca-cafe", true),
  m("2019", "prog", "Maratona de ideação para pós-graduação, núcleos de estudo, PETs e empresas juniores – 1º Desafio Startup UFLA", "1st UFLA Startup Challenge", "desafio-ufla", false),
  m("2019", "prog", "Primeiro batch de pré-aceleração do Agita Sebrae", "First Agita Sebrae pre-acceleration batch", "agita", false),
  m("2019", "prog", "Primeira Hackathon Corporativa do Vale dos Ipês – Hackathon Cocatrel", "First Vale dos Ipês corporate hackathon — Cocatrel", "cocatrel", false),
  m("2020", "amb", "Inauguração da Galax/Fundecc", "Galax/Fundecc opens", "galax", false),
  m("2020", "amb", "Inauguração da Agência de Inovação Zetta", "Zetta Innovation Agency opens", "zetta", false),
  m("2020", "amb", "Inauguração da Unidade Embrapii Zetta/UFLA", "Embrapii Zetta/UFLA unit opens", "embrapii", false),
  m("2020", "pol", "Aprovação da Política de Inovação da UFLA", "UFLA Innovation Policy approved", "politica-ufla", false),
  m("2020", "pol", "Planejamento de Ecossistema de Inovação de MG – Lavras (CERTI)", "Minas Gerais innovation ecosystem planning — Lavras, with CERTI", "certi", false),
  m("2020", "prog", "Execução do 1º TEDxLavras", "1st TEDxLavras", "tedxlavras", false),
  m("2021", "amb", "Inauguração do Hub de Tecnologia NET.USEB Fadminas", "NET.USEB Technology Hub — Fadminas", "netuseb", false),
  m("2021", "prog", "Início da atuação do Agente de Inovação Sebrae ELI", "Sebrae Local Innovation Agent", "sebrae-eli", false),
  m("2021", "amb", "Inauguração do Hub de Inovação NINE Fadminas", "NINE Innovation Hub — Fadminas", "nine", false),
  m("2021", "prog", "2ª Hackathon Corporativa do Vale dos Ipês – Ipê Challenge", "2nd corporate hackathon — Ipê Challenge", "ipe-challenge", false),
  m("2022", "amb", "Fundação da Agência Rhizoma", "Rhizoma Agency is founded", "rhizoma", true),
  m("2022", "prog", "1º Senac X – maratona de ideação para alunos do Ensino Médio", "1st ideation marathon for high-school students", "senac-1", false),
  m("2022", "amb", "Fundação do Hub de Inovação da Unilavras – Área 506", "Unilavras Innovation Hub — Área 506", "area506", false),
  m("2022", "amb", "Fundação do Hub de Inovação da Fagammon – Hive", "Fagammon Innovation Hub — Hive", "hive", false),
  m("2022", "com", "Fundação da Comunidade de Comércio, Indústria e Serviço – Vertics", "Commerce, Industry and Services community — Vertics", "vertics", false),
  m("2022", "prog", "1º Dia Mundial da Criatividade – WCD Lavras", "1st World Creativity Day — WCD Lavras", "wcd-1", false),
  m("2022", "prog", "Início do Programa de Pré-aceleração de Startups para a Cadeia do Leite – InovaLácteos", "Dairy-chain pre-acceleration — InovaLácteos", "inovalacteos", false),
  m("2022", "amb", "Inbatec é certificada com o CERNE 01", "Inbatec earns CERNE 1 certification", "cerne", false),
  m("2023", "prog", "Início do Programa Vuei com agentes de inovação na UFLA e na Fagammon", "Vuei Program: innovation agents at UFLA and Fagammon", "vuei", false),
  m("2023", "amb", "Inauguração da Mansão Jardim", "Mansão Jardim opens", "mansao-jardim", false),
  m("2023", "com", "Inauguração da Confraria de Negócios de Lavras", "Lavras Business Guild", "confraria", false),
  m("2023", "edu", "Início do Programa Decola, unindo as 4 principais instituições de ensino superior de Lavras", "Decola Program: the 4 higher-education institutions together", "decola", false),
  m("2023", "edu", "Inauguração do IF Sul de Minas – Campus Lavras", "IF Sul de Minas — Lavras Campus", "ifsuldeminas", false),
  m("2023", "amb", "Implementação da Rota da Inovação do Vale dos Ipês", "Vale dos Ipês Innovation Route", "rota-inovacao", false),
  m("2023", "prog", "2º Dia Mundial da Criatividade – WCD Lavras", "2nd World Creativity Day — WCD Lavras", "wcd-2", false),
  m("2023", "prog", "Execução do 1º Sesc Impacta", "1st Sesc Impacta", "sesc-impacta", false),
  m("2023", "prog", "3ª Hackathon Corporativa do Vale dos Ipês – Unilavras Sinergia", "3rd corporate hackathon — Unilavras Sinergia", "hackathon-3", false),
  m("2023", "prog", "4ª Hackathon Corporativa do Vale dos Ipês – Unilavras Clinquer", "4th corporate hackathon — Unilavras Clínquer", "hackathon-4", false),
  m("2023", "com", "Inauguração da Comunidade de Networking e Conexão – BNI PRO", "BNI PRO networking community", "bni", false),
  m("2023", "prog", "2º Senac X – maratona de ideação para alunos do Ensino Médio", "2nd ideation marathon for high-school students", "senac-2", false),
  m("2023", "prog", "1ª Semana da Inovação de Lavras", "1st Lavras Innovation Week", "semana-inovacao", false),
  m("2024", "pol", "Atualização do Sistema Municipal de CT&I, Empreendedorismo e Ensino Superior: criação do Prêmio de Inovação de Lavras e redefinição do Conselho de Inovação", "Municipal ST&I System updated, Lavras Innovation Award and a new Innovation Council", "sistema-2024", true),
  m("2024", "amb", "Inauguração do Estúdio X – Fagammon", "Estúdio X — Fagammon", "estudio-x", false),
  m("2024", "prog", "Execução do 2º TEDxLavras", "2nd TEDxLavras", "tedxlavras-2", false),
  m("2024", "prog", "3º Senac X – maratona de ideação para alunos do Ensino Médio", "3rd ideation marathon for high-school students", "senac-3", false),
  m("2024", "prog", "Execução da 1ª Fagammon Week Innovation", "1st Fagammon Week Innovation", "fagammon-week", false),
  m("2024", "prog", "3º Dia Mundial da Criatividade – WCD Lavras", "3rd World Creativity Day — WCD Lavras", "wcd-3", false),
  m("2024", "prog", "Maratona de ideação temática – 2º Desafio Startup UFLA Leite", "2nd UFLA Startup Challenge, dairy-themed", "desafio-leite", false),
  m("2024", "prog", "1ª edição do Prêmio Alma Educação", "1st Alma Educação Award", "alma", false),
  m("2025", "pol", "Início da atuação do Cidade Inovadora: Radar da Inovação, Visão de Futuro, formação de governança e lançamento do Pacto pela Inovação", "Innovative City: innovation radar, future vision, governance and the launch of the Innovation Pact", "cidade-inovadora", true, { titulo: "Lavras assina um Pacto pela Inovação", texto: "Radar da Inovação, Visão de Futuro, governança e o lançamento do Pacto: o ecossistema vira política pública." }),
  m("2025", "pol", "Início da estruturação do SRI Sul de Minas", "Início da estruturação do SRI Sul de Minas", undefined, false),
  m("2025", "pol", "Regulamentação de elementos base para o ecossistema: programas de formação empreendedora, Sandbox, incentivos fiscais, Conselho de Inovação e Fundo de Inovação", "Regulamentação de elementos base para o ecossistema: programas de formação empreendedora, Sandbox, incentivos fiscais, Conselho de Inovação e Fundo de Inovação", undefined, false),
  m("2025", "pol", "Reestruturação da Secretaria de Desenvolvimento Econômico, Urbanismo e Inovação: criação da Superintendência de Inovação", "Innovation Office created within the Economic Development Department", "superinova", false),
  m("2026", "pol", "Lançamento do Sistema Regional de Inovação – SRI Sul de Minas", "Southern Minas Regional Innovation System consolidated", "sri-sul-minas", true, { titulo: "Nasce o SRI Sul de Minas", texto: "Lavras e mais cinco cidades passam a atuar juntas como um Sistema Regional de Inovação." }),
  m("2026", "pol", "Sandbox de Inovação (abril)", "Sandbox de Inovação (abril)", undefined, false),
  m("2026", "pol", "Decreto do COCITIEIS (setembro)", "Decreto do COCITIEIS (setembro)", undefined, false),
  m("2027", "fut", "2ª Reunião da Mesa do Pacto", "2ª Reunião da Mesa do Pacto", undefined, false),
  m("2027", "fut", "1ª edição do Prêmio de Inovação de Lavras", "1ª edição do Prêmio de Inovação de Lavras", undefined, false),
  m("2027", "fut", "Fundo de Inovação", "Fundo de Inovação", undefined, false),
  m("2040", "fut", "Lavras reconhecida como a Capital Brasileira do Futuro do Alimento", "Lavras reconhecida como a Capital Brasileira do Futuro do Alimento", undefined, false),
];
