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
  /** Logo (versao para fundo escuro) e cor da marca, usados no card da secao. */
  logo?: string;
  cor?: string;
};

export type Secao = {
  id: string;
  titulo: string;
  slug: string;
  /** Uma frase de abertura na pagina de entrada da secao. */
  resumo?: string;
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
    resumo: "Quem faz a inovação acontecer em Lavras: a comunidade, a política pública, quem se destaca e a rede regional.",
    paginas: [
      // Fase 3 (19/11/2026, estrutura/fase-3.md): cada card na cor da propria marca.
      {
        titulo: "Vale dos Ipês", slug: "/ecossistema/vale-dos-ipes", status: "novo",
        resumo: "O ecossistema de inovação e empreendedorismo de Lavras. É de quem inova na cidade, não de uma pessoa ou empresa.",
        logo: "/marca/vale-dos-ipes-branco.webp", cor: "#e66f11",
      },
      {
        // O Pacto e o LVRS+: uma pagina so (politica publica). Sem logo nem
        // amarelo aqui: a marca LVRS+ so aparece na pagina dela (regra 9).
        titulo: "LVRS+", slug: "/ecossistema/lvrs", status: "pronto",
        resumo: "O Pacto Lavras pela Inovação: missões, macrodesafios, os 12 projetos e a governança.",
      },
      {
        titulo: "Prêmio de Inovação", slug: "/ecossistema/premio", status: "pronto",
        resumo: "Reconhece pessoas, empresas e instituições que inovam em Lavras.",
        externo: "https://premio.lvrs.com.br", logo: "/marca/premio-branco.webp", cor: "#0d8049",
      },
      {
        titulo: "SRI Sul de Minas", slug: "/ecossistema/sri", status: "pronto",
        resumo: "Lavras e mais cinco cidades atuando juntas como um Sistema Regional de Inovação.",
        externo: "https://srisuldeminas.govup.io/", logo: "/sri/sri-logo-branco.png", cor: "#17A2C4",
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
        titulo: "Vitrine VDI", slug: "/conexoes/vitrine-vdi", status: "pronto", cor: "#e66f11",
        resumo: "O jeito mais rápido e direto de achar oportunidades: pesquisas, pesquisadores e startups.",
      },
      {
        titulo: "Cinturão", slug: "/conexoes/cinturao", status: "novo",
        resumo: "A força do agro em Lavras: como o setor funciona e como investir nele, da agricultura familiar aos grandes produtores e dos métodos tradicionais aos de base tecnológica.",
      },
      {
        // Identidade do Sandbox Lavras (marcas/sandbox).
        titulo: "Sandbox", slug: "/conexoes/sandbox", status: "pronto",
        logo: "/marca/sandbox-branco.webp", cor: "#1b8fa8",
        resumo: "O investidor traz uma solução para Lavras e a testa com segurança.",
      },
    ],
  },
  {
    id: "empreenda",
    titulo: "Empreenda",
    slug: "/empreenda",
    paginas: [
      { titulo: "Abra sua empresa", slug: "/empreenda/abra-sua-empresa", status: "novo", siteAtual: "https://abrasuaempresa.lvrs.com.br" },
      { titulo: "Banca de Ideias", slug: "/empreenda/banca-de-ideias", status: "parcial", siteAtual: "https://ideias.lvrs.com.br" },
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
];

/** Fora das 5 secoes: aparecem no menu como link direto. */
export const NOTICIAS = { titulo: "Notícias e agenda", curto: "Notícias", slug: "/noticias" };
export const ATENDIMENTO = { titulo: "Atendimento ao investidor", curto: "Atendimento", slug: "/atendimento" };

/** Enderecos antigos que continuam funcionando (tambem no vercel.json, como 301). */
export const REDIRECIONA: Record<string, string> = {
  // O Pacto e o LVRS+ (fase 3): os enderecos do Pacto levam a pagina LVRS+.
  "/pacto": "/ecossistema/lvrs",
  "/ecossistema/pacto": "/ecossistema/lvrs",
  "/iniciativas": "/ecossistema/lvrs",
};

/** A secao a que um caminho pertence (para marcar o menu). */
export const secaoDe = (caminho: string) =>
  SECOES.find((s) => caminho === s.slug || caminho.startsWith(`${s.slug}/`));
