/**
 * Sandbox Lavras (/conexoes/sandbox), fase 4 (estrutura/fase-4.md).
 *
 * Texto fixo da pagina. Tudo aqui vem do projeto 10 do Pacto (projetos.ts) e
 * do plano do projeto no Notion; nada foi inventado. Quando o Ramon trouxer o
 * texto final, e so trocar aqui.
 *
 * O manual segue o formato do site do Launch: passos em abas.
 */

/** Link do edital do proximo chamamento. Vazio = o botao mostra "em breve". */
export const CHAMAMENTO_URL = "";

export type Passo = {
  id: string;
  rotulo: string;
  titulo: string;
  texto: string[];
  itens?: string[];
};

export const PASSOS: Passo[] = [
  {
    id: "o-que-e",
    rotulo: "O que é",
    titulo: "Um laboratório vivo para o futuro do alimento.",
    texto: [
      "O Sandbox Lavras é um ambiente controlado para testar, com segurança jurídica e científica, tecnologias e produtos alimentícios inovadores.",
      "A solução sai do papel e vai para o mundo real, dentro de regras claras, acompanhada de perto e com os resultados documentados.",
    ],
  },
  {
    id: "por-que-lavras",
    rotulo: "Por que Lavras",
    titulo: "Testar aqui tem respaldo.",
    texto: ["O teste acontece numa cidade que decidiu ser a Capital do Futuro do Alimento, com estrutura para acompanhar cada projeto."],
    itens: [
      "Segurança jurídica e científica durante o teste",
      "Comitê multissetorial de ética e governança",
      "Transparência: dados do teste num painel público",
      "Conexão dos projetos com o ecossistema de inovação local",
    ],
  },
  {
    id: "como-funciona",
    rotulo: "Como funciona",
    titulo: "Cada sandbox tem um tema.",
    texto: [
      "O tema vira um chamamento, e só se testa dentro de um chamamento. Por isso o caminho começa pelos desafios da cidade.",
    ],
    itens: [
      "Levantar os desafios prioritários e definir o tema",
      "Publicar o edital do chamamento e abrir as inscrições",
      "Selecionar os projetos",
      "Testar em ambiente regulado",
      "Documentar resultados e aprendizados",
    ],
  },
  {
    id: "participe",
    rotulo: "Participe",
    titulo: "O próximo chamamento sai em breve.",
    texto: [
      "Quem pode se inscrever e os critérios de seleção saem no edital de cada chamamento.",
      "Tem um desafio que merece um sandbox? Sugira o tema: ele pode virar o próximo chamamento.",
    ],
  },
];
