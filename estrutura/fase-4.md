# Fase 4 — Conexões (ideação, 19/11/2026)

Só estrutura e conteúdo. Nenhum código foi feito nesta conversa.

## Mapa da seção

| Card na entrada `/conexoes` | Destino | Identidade |
|---|---|---|
| Vitrine VDI | página própria `/conexoes/vitrine-vdi` | LVRS+ (cor da vertical a definir) |
| Cinturão | **aguardando**: o Cinturão vai ganhar um site próprio | a do site do Cinturão |
| Sandbox | página própria `/conexoes/sandbox` | marca Sandbox Lavras (abaixo) |

## Vitrine VDI: uma vitrine de produtos

Funciona como uma loja: o investidor bate o olho, filtra e diz que tem interesse.
Tem três tipos de item: **Pesquisas · Pesquisadores · Startups**.

1. **Abertura**: uma frase e uma busca com filtro pelos três tipos (e pela área: agro, food, tech).
2. **Grade de cards**: foto ou logo, nome, uma linha do que é, área e o botão **"Tenho interesse"**,
   que abre o Atendimento (`/atendimento`) já preenchido com o item.
3. **Detalhe do item**: texto maior, links e contato institucional.

- **Dados:** o Ramon traz os dados de cada tipo depois.
- **Admin:** tem que ser editável no admin. Depende da fase A (banco, adiada). Até lá a lista
  fica em `src/data/` com o mesmo formato que vai para o banco, para a troca ser direta.
- Pesquisadores aparecem pelo nome com consentimento deles. A regra de não expor nomes vale para
  **servidores** da Prefeitura, não para pesquisadores que aceitaram aparecer na vitrine.

## Sandbox: manual no estilo do site do Launch

Mesmo formato do `sites/launch` (painéis em sequência), com a identidade do Sandbox.

1. **O que é o Sandbox**: ambiente controlado para testar soluções com segurança jurídica e
   científica (base: projeto 10 do Pacto em `src/data/projetos.ts`).
2. **Por que testar em Lavras**
3. **Como funciona**: cada sandbox tem um **tema**. O tema vira um **chamamento**, e só se testa
   dentro de um chamamento.
4. **Quem pode participar**
5. **Dois botões:**
   - **"Ver o próximo chamamento"**: o próximo chamamento sai em breve, ainda sem data. Enquanto
     não houver edital, o botão só mostra "em breve". **Não** pede e-mail para avisar, porque não
     há como enviar o aviso. Quando o edital sair, o botão passa a levar a ele.
   - **"Sugerir um tema"**: a pessoa manifesta um tema para um próximo sandbox. É um formulário
     curto (quem é, o tema, por quê, contato) **enviado por e-mail** pelo próprio site, para que a
     equipe receba a solicitação. Usa o mesmo envio e o mesmo destino do Atendimento
     (superinovalavras@gmail.com, fase 7). Como coleta dados, leva aviso de LGPD e consentimento.

Situação (Notion): lei aprovada na Câmara. Faltam o decreto, o comitê de ética e o edital.

### Identidade Sandbox Lavras (tirada do logo, 19/11/2026)

- **Logo:** `[ SBX ]` entre colchetes, um fio vertical e "SANDBOX / LAVRAS" em duas linhas.
  Os colchetes são o símbolo (o ambiente fechado do teste) e podem virar elemento gráfico da página.
- **Cores (aproximadas, tiradas do JPG; confirmar no arquivo original):**
  - petróleo escuro `#0E4D5C`: SBX, colchete esquerdo e "SANDBOX" no fundo claro
  - azul-petróleo claro `#1B8FA8`: colchete esquerdo e fio no fundo escuro
  - âmbar `#F0A500`: colchete direito e "LAVRAS"
  - fundo cinza-claro `#F6F6F6`
- **Letra:** sem serifa, pesada, maiúscula, cantos arredondados e borda levemente irregular
  (efeito carimbo). Nome da fonte a confirmar.
- **Versões:** fundo claro (petróleo + âmbar) e fundo escuro (branco + azul claro + âmbar), cada uma
  com um layout largo e um mais compacto.
- **Arquivos:** em `marcas/sandbox/`: `logo.jpg` e `logo-compacto.jpg` (fundo claro), com
  versões PNG transparentes (`logo.png`, `logo-compacto.png`); `logo-branco.jpg` e
  `logo-branco-compacto.jpg` (para fundo escuro, ainda sem PNG transparente).

## Cinturão

Aguardando. Vai ter um site próprio, que outra equipe está fazendo. Quando sair:
- a página (ou o card) traz o texto do projeto 4 do Pacto ("Cinturão do Alimento/Verde",
  em `src/data/projetos.ts`) e o link para o site, como o Prêmio na fase 3.

## Ainda a definir

- **Onde ficam Lavras Lab, Launch e Academia** (pendência da fase 3): o Ramon decide em outra
  conversa. Não entram na fase 4 por ora.
- Cor da Vitrine VDI e da entrada `/conexoes`.
- Arquivos originais do logo do Sandbox; site e identidade do Cinturão.

## Código (19/11/2026)

- **Sandbox** `/conexoes/sandbox` (`src/pages/Sandbox.tsx`, texto em `src/data/sandbox.ts`): página
  clara na identidade do logo, colchetes como elemento gráfico, manual em 4 abas (O que é · Por que
  Lavras · Como funciona · Participe) e os dois botões. O texto saiu do projeto 10 e do plano no
  Notion; trocar em `sandbox.ts` quando vier o texto final. **Para abrir o chamamento:** pôr o link
  do edital em `CHAMAMENTO_URL`. O botão deixa de mostrar "em breve" e o selo vira "Inscrições abertas".
- **Sugerir um tema:** formulário com consentimento de LGPD. Por enquanto abre o e-mail da pessoa já
  preenchido para superinovalavras@gmail.com (como o Atendimento hoje). A fase 7 troca pelo envio
  do próprio site.
- **Vitrine VDI** `/conexoes/vitrine-vdi` (`src/pages/VitrineVdi.tsx`, dados em
  `src/data/vitrineVdi.ts`): na cor do Vale dos Ipês, com busca, filtro por tipo e área, cards com
  "Tenho interesse" e página por item em `/conexoes/vitrine-vdi/<id>`. Sem dados, mostra "A vitrine
  está sendo montada". O "Tenho interesse" abre `/atendimento?interesse=...` com a mensagem já escrita.
- **Logos:** `public/marca/sandbox.webp` e `sandbox-branco.webp` (o branco foi gerado a partir do
  colorido; o original fica em `marcas/sandbox/logo-branco.png`).
- **Cinturão** continua "em construção" até o site dele sair.
