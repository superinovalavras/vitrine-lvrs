# Fase 3 — Ecossistema (ideação, 19/11/2026)

Só estrutura e conteúdo. Nada de código foi feito nesta conversa.

## Mapa da seção

| Card na entrada `/ecossistema` | Destino | Identidade |
|---|---|---|
| Vale dos Ipês | página própria `/ecossistema/vale-dos-ipes` | marca Vale dos Ipês (`marcas/vale-dos-ipes/IDENTIDADE.md`) |
| LVRS+ (o Pacto **é** o LVRS+) | página própria `/ecossistema/lvrs` | identidade completa LVRS+ (`marcas/lvrs`) |
| Prêmio de Inovação | link externo: https://premio.lvrs.com.br | identidade do Prêmio (`marcas/premio-2026`) |
| SRI Sul de Minas | link externo: https://srisuldeminas.govup.io/ | identidade do SRI |

Consequências no `src/data/menu.ts`:
- a página "Pacto e os 12 projetos" deixa de existir; `/ecossistema/pacto` e `/pacto` redirecionam para `/ecossistema/lvrs`;
- Prêmio vira link externo (sem página interna);
- entra o item SRI Sul de Minas (link externo).

## Página de entrada `/ecossistema`

Mais bonita, principalmente os cards. Um card por item, cada um com logo, a cor da **própria** marca
e uma frase. Card que sai do site mostra o ícone de link externo.
Fazer o código só quando a outra conversa terminar de mexer na home (mesma branch).

## Vale dos Ipês

1. **O que é**: o ecossistema de inovação e empreendedorismo de Lavras. Não pertence a uma pessoa
   nem a uma empresa: é de quem faz inovação na cidade.
2. **Linha do tempo** (milestones), de 1873 até o próximo passo.
   - Fonte: apresentação "Milestones · Vale dos Ipês FINAL.html" (hoje em `Downloads`). Os marcos
     com ano e categoria estão na constante `STOPS` do script; as categorias, em `CAT`.
     Mover o arquivo para dentro do projeto antes da fase de código.
   - 6 categorias: Educação e ciência · Ambientes de inovação · Programas e eventos · Comunidades ·
     Políticas e governança · Próximo passo. Filtro por categoria.
   - 3 capítulos em destaque: nasce o nome Vale dos Ipês · Lavras assina o Pacto pela Inovação ·
     nasce o SRI Sul de Minas.
   - É inspiração, não cópia da apresentação.
3. **Mapa de atores**: incubadoras, pré-aceleradoras, hubs, empresas de base tecnológica e os
   atores do ecossistema em geral.
   - Por ora, lista fixa em `src/data/` (já existe um mapa pronto para começar). Atualizar depois.
   - Futuro (depende da fase A, banco): quem se cadastra como membro do Sistema Municipal de
     Inovação pode ser selecionado pelo admin para aparecer no mapa (com consentimento LGPD).
     Detalhar mais adiante.
4. **Sistema Municipal de Ciência, Tecnologia, Inovação, Empreendedorismo e Ensino Superior**:
   explicação breve + botão de cadastro (link a definir).

## LVRS+ (política pública; o Pacto e os 12 projetos)

A Visão 2040 de "Por que Lavras" é marketing. Aqui é a política pública: reforça a visão,
mas missões, macrodesafios e a visão de futuro moram aqui.

1. Explicação breve com foto (identidade LVRS+ existente)
2. Visão de futuro
3. Missões
4. Macrodesafios
5. Projetos: os 12 do Pacto, em resumo, com botão para o painel (gestaolvrs.govup.io).
   Status e metas ficam no painel, nunca na vitrine.
6. Governança: Mesa do Pacto, COCITIEIS, com link para a parte do Sistema Municipal na página
   do Vale dos Ipês.

Base de código existente: a página do Pacto (`src/pages/Pacto.tsx`) e as listas de
`Vision2040Section.tsx` (missões, macrodesafios).

## O que sai daqui

- Os programas que hoje estão na página LVRS+ (Lavras Lab, Launch, Academia, Observatório, Banca,
  card do Vale dos Ipês) **saem desta página**. Vão para outro lugar, ainda a definir.

## Ainda a definir

- Para onde vão Lavras Lab, Launch e Academia.
- Link do cadastro no Sistema Municipal de Inovação.
- Endereços e quem continua ativo no mapa de atores.
