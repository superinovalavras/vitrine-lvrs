# Aba Empreenda — rascunho (19/11/2026)

**No código desde 19/11/2026** (não commitado): `menu.ts`, `src/pages/Programas.tsx` e
`src/data/programas-empreenda.ts`. A Residência do Ipêtech ficou de fora (é espaço, não programa).

## Ordem da aba

1. **Banca de Ideias** → https://ideias.lvrs.com.br
2. **Programas** → página com cards (abaixo), cada um com texto breve e botão para o site oficial
3. **Abra sua empresa** → https://abrasuaempresa.lvrs.com.br

No código: em `src/data/menu.ts`, seção `empreenda`, a ordem passa a ser Banca de Ideias,
Programas (`/empreenda/programas`, status "parcial") e Abra sua empresa.

## Admin

A lista de programas tem que ser editável no admin: quem cuida cadastra, edita, ordena e
oculta programas. O admin depende da fase A (banco, adiada). Até lá, seguindo a regra da
fase 4, a lista fica em `src/data/programas-empreenda.ts`, no mesmo formato que vai para o
banco:

| Campo | Exemplo |
|---|---|
| `nome` | Avança Café |
| `resumo` | 1–2 frases: o que é e para quem é |
| `realizacao` | quem faz (instituição, nunca nome de servidor) |
| `link` | site oficial |
| `logo` | imagem (opcional) |
| `cores` | as do site do programa (regra: cada iniciativa com as próprias cores) |
| `situacao` | inscrições abertas / em andamento / fluxo contínuo / encerrado |
| `ordem`, `visivel` | controle no admin |

## Cards com dados já levantados

**Launch**
Pré-aceleração gratuita de startups: 14 semanas, até 10 equipes, aulas na plataforma
LAUNCH Digital e encontros no Coworking Unilavras. Inscrições até 18/12/2026.
Realização: Prefeitura de Lavras, com parceria do RAJA. → https://launch.lvrs.com.br
*(fonte: `programas/launch/sobre.md`)*

**Avança Café**
Pré-aceleração de startups e projetos da cadeia do café, com capacitações, mentorias e
conexão com o mercado. Desde 2019, junto com o Coffeethon.
Realização: Embrapa Café, com execução do Ipêtech/UFLA. → https://ipetech.ufla.br/ipe-tech/avanca-cafe
*(Situação: a 7ª edição é de 2025. Há um Demoday do Avança Café com prazo em 16/12/2026.)*

**Incubação Inbatec**
Incubadora de empresas de base tecnológica da UFLA, com certificação CERNE 1. Oferece
mentoria, capacitação e espaço (presencial, coworking ou virtual) por 12 a 36 meses.
Edital em fluxo contínuo. Realização: Inbatec/UFLA, no Ipêtech.
→ https://ipetech.ufla.br/ipe-tech/inba-tech/incubacao

**Residência no Ipêtech** *(confirmar se entra; é espaço, não programa)*
Empresas de base tecnológica instalam a área de P&D no Parque Tecnológico da UFLA, com
acesso a laboratórios e salas. Edital em fluxo contínuo.
→ https://ipetech.ufla.br/ipe-tech/residencia

## Pendentes (faltam dados)

- **Bootcamp**: não achei página oficial. No Notion só aparece "Avaliar início do
  Bootcamp IpêTech", marcado como histórico. Qual bootcamp é e qual é o link?
- **Candidatos** tirados da Trilha Empreendedora (Notion): pré-aceleração do Sebrae,
  YouX Lab, ZettaLab, Coffeethon, Vacathon, InovaLácteos e SEED Vertentes Scale Up
  (edital aberto no Ipêtech). Entram ou não?
- O link do Avança Café em `src/pages/Iniciativas.tsx` (`/index.php/avanca-cafe/`) é
  diferente do oficial passado pelo Ramon. Trocar quando for mexer.

## Trilha empreendedora (04/12/2026, decidido pelo Ramon)

A página Programas deixa de ser grade de cards e vira a **trilha** do quadro do Cluster
AgroFoodTech. A faixa "Digital" do quadro sai. Lacunas aparecem como **"em breve"**, de propósito,
para deixar claro o que falta no ecossistema. Fica de fora: Gov Tech, post-its "Venture", Prêmio,
Fundo de Fomento e o grupo "Privado".

1. **Sensibilização:** TEDx Lavras · Startup Day · Ipê Challenge · World Creativity Day (WCD) · SenacX
2. **Educação empreendedora:** YouX Lab · Jovens em Ação · Zetta Lab · Feira de Engenharia e Tecnologia
3. **Ideação:** Bootcamp IpêStart · Startup Weekend Lavras
4. **Bifurca em dois caminhos:**
   - **Deeptech** → Validação: Pré-incubação (*em breve*, não existe) → Transferência de
     tecnologia: **Conexão UFLA × Mercado** (nome dado por nós; execução Nintec/UFLA) →
     Operação: Incubação Inbatec
   - **Startup** → Validação: Launch · Avança Café → Operação: **Seed** (programa estadual de
     aceleração; em 2026 a execução foi para as 12 mesorregiões de MG; Lavras está no Campo das
     Vertentes, com a UFLA como executora, e tem participação simbólica no Sul de Minas)
5. **Os caminhos se juntam** → Atração, diversificação e validação avançada: Sandbox Lavras
6. **Tração e escala:** Open innovation Gov Inovador (*em breve*: previsto em lei, sem programa) ·
   Open innovation AgroInova (*em breve*, idem) · Residência Ipêtech · Programa de
   internacionalização (*em breve*, plano) · Rodadas de negócio (*em breve*, plano)

Links e fotos: o Ramon junta a partir de `estrutura/checklist-fotos-e-links.md`.

### Visual da trilha (04/12/2026, tarde)
Horizontal: a trilha trava na tela e a rolagem a faz andar para o lado até o fim. Cada etapa é um
card (título + subtítulo) que cresce no mouse ou no clique e mostra os programas. **Nada abre
sozinho** (o Ramon recusou: há quem procure uma etapa específica). Cada programa usa as cores do
próprio programa. Ainda sem identidade: Ipê Challenge, World Creativity Day, Zetta Lab, Feira de
Engenharia e Tecnologia, Conexão UFLA × Mercado e Seed.
