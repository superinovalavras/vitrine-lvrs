/**
 * Mapa do site novo (REPAGINACAO.md, 19/11/2026). O menu, as rotas, o rodape
 * e as paginas de cada secao saem daqui: mudar uma pagina de lugar e mudar so
 * este arquivo.
 *
 * Durante a obra, so portugues (regra 4 do plano). As outras linguas entram
 * na fase 9.
 *
 * `status` diz de onde a pagina parte: "pronto" (o conteudo ja existe e e so
 * mover), "parcial" (existe uma parte) ou "novo". Nao aparece no site.
 * `siteAtual` e o endereco do site que ja existe sobre o assunto; enquanto a
 * pagina esta em obra, ela leva para la.
 */

export type Status = "pronto" | "parcial" | "novo";

export type PaginaMenu = {
  titulo: string;
  slug: string;
  status: Status;
  resumo?: string;
  siteAtual?: string;
  /** A pagina e outro site: o menu e o card levam direto para la. */
  externo?: string;
  /** Pagina deste site que abre em nova aba (a revista), para nao perder a aba do site. */
  novaAba?: boolean;
  /** Logo (versao para fundo escuro) e cor da marca, usados no card da secao. */
  logo?: string;
  cor?: string;
  /** Animacao propria no lugar do logo (ver Porta em pages/Secao.tsx). */
  arte?: "globo-banca" | "foguete" | "grafico-abra" | "revista";
  /** Logo ou arte centrada na faixa (simbolo sozinho, icone). */
  centro?: boolean;
  /** Fundo e texto do site da marca: o card inteiro veste a identidade dela. */
  fundo?: string;
  texto?: string;
};

export type Secao = {
  id: string;
  titulo: string;
  slug: string;
  /** Uma frase de abertura na pagina de entrada da secao. */
  resumo?: string;
  /** Para onde o item do menu leva, quando nao e a pagina de entrada da secao. */
  abre?: string;
  paginas: PaginaMenu[];
};

export const SECOES: Secao[] = [
  {
    id: "por-que-lavras",
    titulo: "Por que Lavras",
    slug: "/por-que-lavras",
    paginas: [
      { titulo: "Visão 2040", slug: "/por-que-lavras/visao-2040", status: "pronto" },
      { titulo: "Observatório VDI", slug: "/por-que-lavras/observatorio", status: "parcial", siteAtual: "https://observatorio.lvrs.com.br" },
    ],
  },
  {
    id: "ecossistema",
    titulo: "Ecossistema",
    slug: "/ecossistema",
    resumo: "Quem faz a inovação acontecer em Lavras: a comunidade, a política pública e a rede regional.",
    paginas: [
      // Fase 3 (19/11/2026, estrutura/fase-3.md): cada card na cor da propria marca.
      {
        titulo: "Vale dos Ipês", slug: "/ecossistema/vale-dos-ipes", status: "novo",
        resumo: "O ecossistema de inovação e empreendedorismo de Lavras. É de quem inova na cidade, não de uma pessoa ou empresa.",
        logo: "/marca/vale-dos-ipes-branco.webp", cor: "#e66f11", fundo: "#012928", texto: "#FFFFFF",
      },
      {
        // O Pacto e o LVRS+: uma pagina so (politica publica). 04/12/2026: o
        // Ramon pediu o card com o nome e o logo do Pacto (LVRS+ em amarelo).
        titulo: "Pacto pela Inovação", slug: "/ecossistema/lvrs", status: "pronto",
        resumo: "O Pacto Lavras pela Inovação: missões, macrodesafios, os 12 projetos e a governança.",
        logo: "/marca/lvrs-pacto.png", cor: "#facc05", fundo: "#012928", texto: "#FFFFFF",
      },
      // 04/12/2026: o Ecossistema fica com 3 cards (Vale dos Ipes, Pacto e SRI);
      // o Premio saiu daqui.
      {
        titulo: "SRI Sul de Minas", slug: "/ecossistema/sri", status: "pronto",
        resumo: "Lavras e mais cinco cidades atuando juntas como um Sistema Regional de Inovação.",
        logo: "/sri/sri-logo-branco.png", cor: "#17A2C4", fundo: "#0F1E2E", texto: "#F2F2EF",
      },
    ],
  },
  {
    id: "conexoes",
    titulo: "Conexões",
    slug: "/conexoes",
    paginas: [
      {
        // Fase 4 (19/11/2026, estrutura/fase-4.md): vitrine do Vale dos Ipes, no laranja dele.
        titulo: "Vitrine VDI", slug: "/conexoes/vitrine-vdi", status: "pronto", cor: "#e66f11", fundo: "#012928", texto: "#FFFFFF",
        resumo: "O jeito mais rápido e direto de achar oportunidades: pesquisas, pesquisadores e startups.",
      },
      {
        titulo: "Cinturão", slug: "/conexoes/cinturao", status: "novo",
        resumo: "A força do agro em Lavras: como o setor funciona e como investir nele, da agricultura familiar aos grandes produtores e dos métodos tradicionais aos de base tecnológica.",
      },
      {
        // Identidade do Sandbox Lavras (marcas/sandbox).
        titulo: "Sandbox", slug: "/conexoes/sandbox", status: "pronto",
        logo: "/marca/sandbox-branco.webp", cor: "#1b8fa8", fundo: "#0a4d5d", texto: "#FFFFFF",
        resumo: "O investidor traz uma solução para Lavras e a testa com segurança.",
      },
    ],
  },
  {
    // 04/12/2026: clicar em "Empreenda" leva direto a trilha; o menu tem a
    // trilha e as ferramentas (Banca, Abra sua empresa, Observatorio e o que vier).
    id: "empreenda",
    titulo: "Empreenda",
    slug: "/empreenda",
    abre: "/empreenda/trilha",
    paginas: [
      {
        titulo: "Trilha empreendedora", slug: "/empreenda/trilha", status: "parcial",
        resumo: "A trilha de quem empreende em Lavras, do primeiro evento à empresa que cresce, com os programas de cada etapa.",
        arte: "foguete",
      },
      {
        titulo: "Ferramentas", slug: "/empreenda/ferramentas", status: "novo",
        resumo: "Ferramentas gratuitas para quem empreende: testar a ideia, abrir a empresa e conhecer o ecossistema em números.",
      },
    ],
  },
  {
    id: "viva-lavras",
    titulo: "Viva Lavras",
    slug: "/viva-lavras",
    paginas: [
      { titulo: "Festival", slug: "/viva-lavras/festival", status: "novo" },
      { titulo: "Circuito VDI", slug: "/viva-lavras/circuito-vdi", status: "novo" },
      // A peca "Turismo e cultura" do mosaico da home leva para ca (19/11/2026).
      { titulo: "Turismo", slug: "/viva-lavras/turismo", status: "novo" },
    ],
  },
  {
    // 16/12/2026: Noticias virou secao com divisoes; a revista e a primeira.
    // Divisao nova entra nesta lista.
    id: "noticias",
    titulo: "Notícias",
    slug: "/noticias",
    paginas: [
      {
        // Endereco curto, para QR code e WhatsApp.
        titulo: "Revista · Edição 2026", slug: "/revista", status: "pronto", novaAba: true, arte: "revista",
        resumo: "Lavras, a capital brasileira do futuro do alimento: folheie a primeira edição da revista da cidade, de 2026, ou baixe em PDF.",
      },
    ],
  },
];

/**
 * Ferramentas de quem empreende (/empreenda/ferramentas). Cada uma e um site
 * proprio e o card veste a identidade dele. Ferramenta nova entra aqui.
 */
export const FERRAMENTAS: PaginaMenu[] = [
  {
    titulo: "Banca de Ideias", slug: "/empreenda/banca-de-ideias", status: "pronto",
    resumo: "Teste sua ideia de negócio com uma banca de pessoas simuladas, que avaliam, testam e indicam. Grátis.",
    externo: "https://ideias.lvrs.com.br",
    // Sem logo do Vale dos Ipes: a faixa mostra o globo das 1.000 pessoas, do reel da Banca.
    arte: "globo-banca", cor: "#b45ccf", fundo: "#161418", texto: "#F3EEF5",
  },
  {
    titulo: "Abra sua empresa", slug: "/empreenda/abra-sua-empresa", status: "pronto",
    resumo: "O passo a passo para abrir sua empresa em Lavras, com o link de cada sistema.",
    externo: "https://abrasuaempresa.lvrs.com.br",
    // Identidade do site (marcas/abrasuaempresa): azul-marinho e amarelo.
    logo: "/marca/abrasuaempresa-simbolo-branco.png", arte: "grafico-abra", cor: "#FFD700", fundo: "#003366", texto: "#FFFFFF",
  },
  {
    titulo: "Observatório VDI", slug: "/empreenda/observatorio", status: "pronto",
    resumo: "O censo do Vale dos Ipês: a maturidade das startups da cidade, medida a cada seis meses.",
    externo: "https://observatorio.lvrs.com.br",
    // Cores do site do Observatorio: azul profundo com verde de destaque.
    logo: "/iniciativas/observatorio.png", cor: "#00F5A0", fundo: "#0A2540", texto: "#FFFFFF",
  },
];

/** Fora das secoes: aparece no menu como link direto. */
export const ATENDIMENTO = { titulo: "Atendimento ao investidor", curto: "Atendimento", slug: "/atendimento" };

/** Enderecos antigos que continuam funcionando (tambem no vercel.json, como 301). */
export const REDIRECIONA: Record<string, string> = {
  // O Pacto e o LVRS+ (fase 3): os enderecos do Pacto levam a pagina LVRS+.
  "/pacto": "/ecossistema#lvrs",
  "/ecossistema/pacto": "/ecossistema#lvrs",
  "/iniciativas": "/ecossistema#lvrs",
  // Ecossistema numa pagina so (04/12/2026): cada parte e uma ancora.
  "/ecossistema/vale-dos-ipes": "/ecossistema#vale-dos-ipes",
  "/ecossistema/lvrs": "/ecossistema#lvrs",
  "/ecossistema/sri": "/ecossistema#sri",
  // Empreenda (04/12/2026): a secao abre na trilha, que era /empreenda/programas.
  "/empreenda": "/empreenda/trilha",
  "/empreenda/programas": "/empreenda/trilha",
  // As ferramentas ficam embaixo da trilha, na mesma pagina; o menu leva direto a elas.
  "/empreenda/ferramentas": "/empreenda/trilha#ferramentas",
};

/** A secao a que um caminho pertence (para marcar o menu). */
export const secaoDe = (caminho: string) =>
  SECOES.find((s) => caminho === s.slug || caminho.startsWith(`${s.slug}/`) || s.paginas.some((p) => p.slug === caminho));
