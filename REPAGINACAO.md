# Repaginação do lvrs.com.br

Plano de trabalho. **Cada conversa nova começa com:** "leia `sites/vitrine/REPAGINACAO.md` e faça a fase N".
Ao fim de cada fase, marque `[x]` aqui e anote o que mudou de decisão. Este arquivo é a memória do projeto.

## Mapa novo (19/11/2026)

- **Home (Invista)**: "Capital do Futuro do Alimento" + **Atendimento ao investidor** (botão fixo)
- **Por que Lavras**: Visão 2040 (pronto) · Observatório VDI (parcial)
- **Ecossistema**: Vale dos Ipês (novo) · LVRS+ (pronto) · Prêmio Inovação (pronto) · **Pacto e os 12 projetos**
- **Conexões**: Vitrine VDI (novo) · Cinturão (novo) · Sandbox (parcial)
- **Empreenda**: Abra sua empresa (novo) · Banca de Ideias (parcial)
- **Viva Lavras**: Festival (novo) · Circuito VDI (novo)
- **Notícias e agenda**: nova

Hoje o site tem 3 rotas: `/` (Invista, 621 linhas num arquivo só), `/pacto`, `/iniciativas`.

## Decisões tomadas (19/11/2026)

**O que cada página de Conexões é:**
- **Sandbox**: o investidor traz uma solução para Lavras e a testa com segurança.
- **Cinturão**: a força do agro em Lavras, como o setor funciona e como investir nele, da agricultura
  familiar aos grandes produtores e dos métodos tradicionais aos de base tecnológica.
- **Vitrine VDI**: o jeito mais rápido e direto de achar oportunidades: tecnologias, pesquisas,
  pesquisadores e startups.

**Atendimento ao investidor**, sem sair do site:
- formulário em que o investidor diz quem é e o que procura;
- envio de e-mail pelo próprio site;
- WhatsApp da Secretaria de Desenvolvimento Econômico, Urbanismo e Inovação: +55 35 98863-8608.
  No site aparece o nome da secretaria, nunca o do servidor (Orientação 001/2026/CTTC).
- Coletar dados exige aviso de LGPD e consentimento no formulário (guia em `documentos/`).

**Notícias**: automáticas, sobre os temas do site (agro, alimento, inovação, Lavras), buscadas sem
ninguém procurar à mão. O admin pode tirar uma notícia que não caiba.

**Agenda**: manual, cadastrada e atualizada no admin.

**Pacto e projetos**: entram em Ecossistema, com edição separada.

**Área admin com papéis.** Ninguém edita fora do seu papel:
| Papel | Edita |
|---|---|
| Admin | tudo: textos, notícias, agenda, usuários |
| Comunicação | notícias e agenda |
| Pacto | Pacto e os 12 projetos |

Consequência: o site deixa de ser só front-end. Ganha banco + login (Supabase) e uma tarefa
agendada que busca as notícias. O que é editável sai de `src/data/` e vai para o banco; o que é
layout continua no código.

## Regras para gastar pouco

1. **Uma fase por conversa.** Fechou a fase, faz o commit e abre conversa nova. Nada de emendar.
2. **Conteúdo antes de código.** O Ramon traz os textos de cada página (pode ser rascunho em tópicos).
   Claude não inventa conteúdo e não pesquisa o que o Ramon já sabe.
3. **Texto fixo mora em `src/data/`; texto editável, no banco.** Nunca dentro dos componentes.
4. **Só português durante a obra.** As outras 5 línguas entram de uma vez na última fase.
5. **Reaproveitar antes de criar.** Visão 2040, LVRS+, Prêmio, Observatório e Banca já existem: é só mover.
   Card que leva a outro site (Abra sua empresa, Banca, Prêmio) é link, não cópia.
   Login e admin: copiar o padrão do Observatório (Next+Supabase, já tem admin), sem reinventar.
6. **Um print por fase**, no fim. Durante o trabalho, a conferência é por texto/DOM.
7. **Modelo:** Opus nas fases 0 e A (arquitetura). Nas outras, Sonnet.
8. **Branch `repaginacao`**: o site no ar não quebra. A Vercel gera um link de prévia a cada push; o merge na `main` só acontece no fim.
9. **Identidade:** o site é **da cidade**, não do Pacto. O LVRS+ é a marca do Pacto: logo, amarelo e
   arcos só na página do Pacto (e na de LVRS+). No menu vai "Lavras"; a cor padrão é `data-vertical="cidade"`
   (teal, em `index.css`); agro/food/tech mantêm suas cores. *(Corrigido em 19/11/2026.)*

## Fases

- [x] **0. Esqueleto** (Opus): menu novo com as 5 seções, rotas, páginas vazias com título,
      botão de Atendimento. Quebrar `Invista.tsx` em seções. Redirecionar `/pacto` e `/iniciativas`.
      *Feito em 19/11/2026, branch `repaginacao`.* O que ficou:
      - **Mapa num arquivo só:** `src/data/menu.ts` (seções, páginas, slugs, status, site atual).
        Menu, rotas e rodapé leem dele. Mudar uma página de lugar = mudar só esse arquivo.
      - **Rotas:** `/por-que-lavras/{visao-2040,observatorio}`, `/ecossistema/{vale-dos-ipes,lvrs,premio,pacto}`,
        `/conexoes/{vitrine-vdi,cinturao,sandbox}`, `/empreenda/{abra-sua-empresa,banca-de-ideias}`,
        `/viva-lavras/{festival,circuito-vdi}`, `/noticias`, `/atendimento`. Cada seção tem página de
        entrada (`/conexoes` etc.) com as portas para as páginas dela.
      - **Páginas vazias** mostram título e "em construção"; as que já têm site (Observatório, Prêmio,
        Abra sua empresa, Banca) ganham o botão "Ver o site atual".
      - **Pacto e Iniciativas não ficaram vazios:** `/ecossistema/pacto` mostra a página do Pacto e
        `/ecossistema/lvrs` a de Iniciativas, até as fases delas (mapa `PRONTAS` em `App.tsx`).
      - **Redirecionamento:** `/pacto` e `/iniciativas` levam às novas no navegador e com 301 no `vercel.json`.
      - **Atendimento:** botão fixo no canto (some na própria página). `/atendimento` usa, por ora, o
        mesmo formulário do fim da home (mailto); a fase 7 troca.
      - **Home:** `Invista.tsx` virou 9 arquivos em `src/components/invista/` (Hero, Numeros, Cidade,
        Setor, OndeSeInstalar, Incentivos, Passos, ChamadaIniciativas, Contato). Visual igual.
      - **Menu:** `MenuSite.tsx` substitui a `BarraEcossistema` (apagada). No computador cada seção
        abre a lista no hover/foco; no celular o botão Menu abre tudo. Os links para Lab, Launch e
        painel de gestão saíram do menu: estão na página LVRS+ e no rodapé.
      - **Fica para a fase 9:** `sitemap.xml` ainda lista `/pacto` e `/iniciativas`.
      - **Cor por seção** (regra 9) ainda não foi definida: todas usam a do Pacto. `Pagina.tsx`
        já aceita `vertical`; decidir na fase de cada seção.
- [ ] **A. Banco e admin** (Opus): Supabase com as tabelas (textos, notícias, agenda, projetos,
      contatos), login, os 3 papéis com regras no banco (RLS) e a tela `/admin` básica.
      *Adiada em 19/11/2026: o Ramon faz depois, sozinho. Até lá, as páginas leem de `src/data/`;
      o que depende do banco (notícias automáticas, agenda pelo admin, cópia dos contatos) espera.*
- [ ] **1. Home (Invista)**: repaginar com o mote "Capital do Futuro do Alimento".
      *Revisão com o chefe em 19/11/2026 (feito, falta a revista e a foto):*
      - Home fala de Lavras em geral: sem identidade do Pacto (amarelo, arcos, logos LVRS+ por vertical)
        nem do Vale dos Ipês (logo saiu do rodapé da home). Cor inicial = Agro.
      - Logos coloridas → símbolos próprios de agro (broto), food (grão de café) e tech (chip), em
        `src/components/invista/Simbolo.tsx`.
      - Sul de Minas saiu da home e virou `/ecossistema/sri` (conteúdo do SRI como estava).
      - Mosaico: degradê mais forte; peça com página vira botão (Turismo → `/viva-lavras/turismo`,
        as outras quando tiverem página). Card "Seu setor não está aqui?" ganhou o botão da revista.
      - Setor: "A vocação certa para seu negócio / Futuro do mundo está aqui."; sem dados de Minas.
        Agro: Tbit, INCT Café, LEMAF UFLA. Food: Gastronomia, CRAQC. Tech: sem Comau/TRW, Ipêtech.
      - Incentivos: só terreno, licenciamento, sandbox e fundo; texto da Lei de Inovação (a "Lei
        Municipal de Desenvolvimento Econômico" não existe). Soft landing sem "a Prefeitura".
      - Fim da home: faixa do Observatório (painel para o investidor cruzar dados, empresas grandes
        e pequenas) → faixa da revista → agenda (`src/data/agenda.ts`, manual) → contato com o
        secretário (foto e nome autorizados), WhatsApp e e-mail.
      - **Pendente:** link/arquivo da revista (`REVISTA.url` em `data/invista.ts`). Foto, nome do
        secretário e WhatsApp (+55 35 98863-8608) já estão. Agenda: estrutura pronta, conteúdo depois.
      - **Regra do site inteiro:** a frase "terra dos ipês" é proibida (saiu de todo o código).
- [ ] **2. Por que Lavras**: Visão 2040 + Observatório VDI.
- [ ] **3. Ecossistema**: Vale dos Ipês, LVRS+, Prêmio, Pacto e projetos (lendo do banco).
      *04 a 07/12/2026:* `/ecossistema` virou uma página só: 3 cards (Vale dos Ipês, Pacto pela
      Inovação com o logo LVRS+, SRI) e, rolando, as três partes (`pages/Ecossistema.tsx`). Os
      endereços antigos viram âncoras (`#vale-dos-ipes`, `#lvrs`, `#sri`). Prêmio saiu dos cards e
      virou faixa no fim do Pacto (`FaixaPremio`). SRI voltou com o mapa das 6 cidades (`SetorSRI`).
      Milestones com rolagem lateral (a página trava e anda para o lado). Falta: logos em boa
      resolução (lista em `estrutura/checklist-fotos-e-links.pdf`) e o banco.
- [ ] **4. Conexões**: Vitrine VDI, Cinturão, Sandbox.
- [x] **5. Empreenda**: trilha empreendedora + ferramentas.
      *04 a 07/12/2026:* clicar em Empreenda abre `/empreenda/trilha` (`pages/Programas.tsx`,
      dados em `data/programas-empreenda.ts`): trilha horizontal com rolagem lateral, bifurcação
      Deeptech/Startup, programas nas cores de cada um, lacunas "em breve". Embaixo, as
      Ferramentas (Banca, Abra sua empresa, Observatório; lista `FERRAMENTAS` em `menu.ts`).
      Falta: fotos e links dos programas (checklist).
- [ ] **6. Viva Lavras**: Festival, Circuito VDI.
- [ ] **7. Atendimento**: formulário + e-mail com LGPD, WhatsApp da secretaria.
- [ ] **8. Notícias e agenda**: busca automática agendada, filtro por tema, ocultar no admin; agenda manual.
- [ ] **9. Fechamento**: 5 traduções, SEO e sitemap das rotas novas, um print por página, merge e deploy.

## O que o Ramon traz em cada fase

Antes de abrir a conversa da fase, deixe numa pasta (ou cole na mensagem):
- texto de cada bloco, mesmo em tópicos;
- fotos e logos (os logos oficiais saem de `marcas/`);
- links de destino (sites, formulários).

**Infra (19/11/2026):**
- Supabase e Vercel na **conta institucional** (superinova), não na pessoal.
- Formulário e e-mail do Atendimento chegam em **superinovalavras@gmail.com**. Os contatos também
  ficam guardados no admin, como cópia de segurança e com consentimento de LGPD.
- Notícias: Google Notícias por palavra-chave + sites da Prefeitura, UFLA e Embrapa (fontes públicas).
  Palavras-chave iniciais: Lavras, agro, futuro do alimento, inovação, startup, UFLA, Embrapa.
  Dá para ajustar no admin.

**Traduções no admin:** sem API paga. Ao salvar um texto em português, o admin avisa quais línguas
ficaram desatualizadas e pede para subir as outras versões. O editor traduz numa ferramenta gratuita
(Google Tradutor, DeepL) e cola. Enquanto uma língua não for atualizada, o site mostra a versão
anterior dela (ou o português, se nunca houve tradução). O painel lista as pendências de tradução.

## Decisões em aberto

Nenhuma.
