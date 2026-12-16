import { SECRETARIO, WHATSAPP } from "@/data/invista";
import { Abre, Foto, FotoCheia, Imagem, Lista, Topicos, type Pagina } from "../pecas";

export const CAP6: Pagina[] = [
  { id: "cap6-foto", titulo: "Capítulo 6", miolo: <FotoCheia src="lavras-azul" alt="Lavras vista do alto em um dia de céu azul" legenda="Vista aérea de Lavras" /> },
  {
    id: "cap6",
    titulo: "Por que Lavras?",
    miolo: (
      <div className="rv-miolo rv-pilha rv-abre rv-fundo-food">
        <span className="rv-grande-num" aria-hidden="true">6</span>
        <h2>Por que Lavras?</h2>
        <p className="rv-lead menor">Lavras não compete com as megacidades. Ela oferece algo diferente e cada vez mais valioso:</p>
        <ul className="rv-linhas empurra"><li>Escala suficiente para crescer</li><li>Conhecimento para inovar</li><li>Infraestrutura para operar</li><li>Qualidade de vida para reter talentos</li><li>Governança para dar previsibilidade</li></ul>
        <p>Na agenda global do futuro do alimento, Lavras se posiciona como um dos territórios mais preparados do Brasil para empresas comprometidas com a criação de valor de longo prazo.</p>
      </div>
    ),
  },
  {
    id: "chegada",
    titulo: "Chegada assistida",
    miolo: (
      <div className="rv-miolo compacta rv-pilha">
        <h3>Chegada assistida e apoio ao investidor</h3>
        <p className="rv-lead menor">Lavras se estruturou para ser mais do que um endereço atraente: é uma parceira ativa em toda a jornada do investimento, do primeiro contato à operação plena.</p>
        <div className="rv-cols">
          <p>A cidade entende que empresas internacionais precisam de clareza, agilidade, coordenação e confiança nas instituições, sobretudo ao entrar em um novo país.</p>
          <p>Por isso, adota a chegada assistida (soft landing), com apoio estruturado do setor público desde a primeira conversa até a implantação e a operação.</p>
        </div>
        <div className="rv-fecho verde empurra">
          <h3>Uma única porta de entrada para o investidor</h3>
          <p>Quem investe em Lavras conta com uma <em>interlocução institucional centralizada</em>, pensada para simplificar decisões e execução. Esse modelo garante:</p>
          <Lista itens={["canais de comunicação claros;", "respostas coordenadas entre as secretarias municipais;", "solução mais rápida de questões administrativas e regulatórias;", "menos atrito nas fases de instalação e expansão."]} />
          <p>Em vez de percorrer estruturas públicas fragmentadas, a empresa lida com um <em>governo local coordenado</em>, alinhado em torno do desenvolvimento econômico e da atração de investimentos.</p>
        </div>
      </div>
    ),
  },
  {
    id: "apoio",
    titulo: "Apoio de ponta a ponta",
    miolo: (
      <div className="rv-miolo rv-faixas">
        <header>
          <h3>Apoio institucional de ponta a ponta</h3>
          <p>O apoio de Lavras ao investidor costuma incluir três momentos. Essa continuidade reduz a incerteza e reforça parcerias de longo prazo entre as empresas e o território.</p>
        </header>
        <section className="rv-fundo-agro"><h4>Antes do investimento</h4><Lista itens={["Apresentação do território e do perfil econômico", "Identificação de locais e áreas industriais adequados", "Orientação preliminar sobre normas e tributos", "Conexão com universidades, centros de pesquisa e parceiros locais"]} /></section>
        <section className="rv-fundo-turismo"><h4>Na implantação</h4><Lista itens={["Apoio nos processos de licenciamento e autorização", "Coordenação com as equipes de urbanismo, meio ambiente e infraestrutura", "Facilitação do acesso a programas estaduais de incentivo", "Ajuda na contratação e em parcerias de capacitação"]} /></section>
        <section className="rv-fundo-tech"><h4>Na operação</h4><Lista itens={["Relação institucional contínua", "Apoio à expansão, à diversificação ou a novas linhas de produto", "Conexão com programas de inovação e pesquisa aplicada", "Integração ao ecossistema local e regional"]} /></section>
      </div>
    ),
  },
  {
    id: "talentos",
    titulo: "Acesso a talentos",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre">
        <h3>Acesso a talentos e formação de equipes</h3>
        <div className="rv-cols">
          <div>
            <p>Como talento é fator crítico de sucesso, Lavras apoia ativamente as empresas na conexão com seu ecossistema de ensino e pesquisa.</p>
            <p>A qualidade de vida, a segurança e o sistema educacional da cidade favorecem ainda mais a retenção de talentos, reduzindo a rotatividade e os custos de operação no longo prazo.</p>
          </div>
          <div>
            <p>Isso inclui:</p>
            <Lista itens={["acesso a formandos e pesquisadores da UFLA e de outras instituições;", "parcerias para programas de capacitação sob medida;", "colaboração em projetos de pesquisa aplicada e inovação;", "apoio à vinda de profissionais e suas famílias para a cidade."]} />
          </div>
        </div>
        <h3>Previsibilidade institucional e governança próxima</h3>
        <div className="rv-cols">
          <div>
            <p>Um dos maiores diferenciais de Lavras é o acesso a quem decide. O investidor conta com:</p>
            <Lista itens={["diálogo direto com a liderança municipal;", "processos de decisão transparentes;", "abordagem pragmática na solução de problemas;", "soluções sob medida, dentro dos marcos legais e regulatórios."]} />
          </div>
          <p>Esse modelo de governança próxima aumenta a previsibilidade, fator crítico para o investidor internacional que avalia compromissos de médio e longo prazo.</p>
        </div>
      </div>
    ),
  },
  {
    id: "como-comecar",
    titulo: "Como começar",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-food">
        <h3 className="grande">Como começar</h3>
        <p className="rv-lead menor">As empresas interessadas em investir em Lavras costumam seguir um caminho simples:</p>
        <Topicos className="contados passos" itens={[
          ["Primeiro contato e diálogo estratégico", "Entender as necessidades do negócio, os prazos e o perfil do investimento."],
          ["Avaliação do território e da viabilidade", "Opções de localização, infraestrutura, incentivos e marco regulatório."],
          ["Visita e imersão no ecossistema", "Reuniões com governo, universidades e empresas locais."],
          ["Estruturação do projeto e apoio à implantação", "Licenciamento, incentivos, equipe e montagem da operação."],
          ["Parceria de longo prazo e expansão", "Apoio institucional contínuo e integração ao ecossistema."],
        ]} />
        <p>Lavras não se coloca como facilitadora de uma ocasião só, e sim como parceira estratégica de longo prazo de empresas comprometidas com o crescimento sustentável.</p>
      </div>
    ),
  },
  {
    id: "parceria-concreta",
    titulo: "Do interesse à parceria concreta",
    miolo: (
      <div className="rv-cheia rv-sobre">
        <Foto src="funil-tarde" alt="Represa do Funil ao entardecer" legenda="Vista aérea da Represa do Funil" />
        <div>
          <blockquote>Do interesse estratégico à parceria concreta</blockquote>
          <p className="rv-lead menor">Este documento é um convite. Não a uma oportunidade genérica, mas a um diálogo estratégico baseado em dados, em preparo institucional e em potencial econômico real.</p>
          <div className="rv-cols">
            <p>Lavras está preparada para dialogar com empresas e investidores que buscam uma plataforma estruturada, previsível e de longo prazo para operar no Brasil.</p>
            <p>A cidade entende que decisões internacionais de investimento exigem tempo, diligência e confiança. Por isso, Lavras se coloca como parceira na avaliação, e não apenas como um destino a ser promovido.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "proximos-passos",
    titulo: "Próximos passos",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre cor-agro">
        <section>
          <h3>Próximos passos para empresas e investidores</h3>
          <p>Organizações interessadas em investir em Lavras são convidadas a seguir um processo estruturado e transparente.</p>
        </section>
        <Topicos className="contados etapas" itens={[
          ["Diálogo estratégico", <>Uma primeira conversa para entender o modelo de negócio e os objetivos de expansão, o foco setorial e o perfil tecnológico, o horizonte de investimento e as necessidades de operação. Essa etapa permite a Lavras adaptar as informações e o apoio ao contexto de cada empresa.</>],
          ["Avaliação de viabilidade e localização", <>Havendo interesse, a cidade pode apoiar com identificação de terrenos e áreas industriais adequados, esclarecimentos preliminares sobre normas e tributos, análise de infraestrutura e logística, disponibilidade de mão de obra e caminhos de capacitação. Essa fase existe para reduzir a incerteza e apoiar decisões bem informadas.</>],
          ["Visita e imersão no ecossistema", <>Lavras incentiva a visita presencial como etapa essencial. Ela pode incluir reuniões com a liderança municipal, encontros com universidades e centros de pesquisa, visitas a áreas industriais e empresas em operação e diálogo com parceiros locais. Essas visitas dão uma visão realista das condições de operação e da cultura institucional.</>],
          ["Estruturação do projeto e apoio à implantação", <>Para as empresas que seguem adiante, Lavras oferece coordenação institucional entre as secretarias, apoio nos processos de licenciamento e implantação, facilitação do acesso a programas estaduais e federais e acompanhamento contínuo da relação. O objetivo é garantir uma implantação tranquila e o sucesso da operação no longo prazo.</>],
        ]} />
      </div>
    ),
  },
  {
    id: "convite",
    titulo: "Um convite aberto",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3 className="grande">Um convite aberto</h3>
        <div className="rv-cols">
          <div>
            <p>Lavras recebe de portas abertas:</p>
            <Lista itens={["empresas internacionais;", "investidores estratégicos;", "empresas movidas a inovação;", "projetos industriais e tecnológicos de longo prazo."]} />
          </div>
          <div>
            <p>A cidade tem afinidade especial com organizações comprometidas com:</p>
            <Lista itens={["crescimento sustentável;", "inovação aplicada;", "desenvolvimento de talentos;", "criação de valor nas cadeias do alimento e da tecnologia."]} />
          </div>
        </div>
        <div className="rv-fecho verde empurra">
          <h3>Parceria com visão de longo prazo</h3>
          <p>Lavras não vê o investimento como uma transação única. A cidade busca:</p>
          <ul className="rv-linhas"><li>Relações duradouras</li><li>Objetivos de desenvolvimento compartilhados</li><li>Criação de valor para os dois lados</li></ul>
          <p>Para empresas dispostas a se envolver com esse espírito, Lavras oferece um território que reúne conhecimento, infraestrutura, acesso às instituições e qualidade de vida, em uma escala eficiente e fácil de administrar.</p>
        </div>
      </div>
    ),
  },
  {
    id: "contato",
    titulo: "Vamos continuar a conversa",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre rv-fundo-food">
        <h3 className="grande">Vamos continuar a conversa</h3>
        <p className="rv-lead menor">Convidamos empresas e investidores interessados a iniciar o diálogo e descobrir como Lavras pode apoiar sua próxima fase de crescimento no Brasil.</p>
        <p className="rv-frase">Lavras está pronta. A plataforma está montada. O próximo passo é uma conversa.</p>
        <div className="rv-contato">
          <Imagem src={SECRETARIO.foto} alt={SECRETARIO.nome} />
          <div>
            <h4>{SECRETARIO.nome}</h4>
            <p>{SECRETARIO.cargo}</p>
            <p><a href={`https://wa.me/${WHATSAPP.numero}`} target="_blank" rel="noreferrer">WhatsApp: {WHATSAPP.exibicao}</a></p>
            <p><a href="mailto:superinovalavras@gmail.com">superinovalavras@gmail.com</a></p>
          </div>
        </div>
      </div>
    ),
  },
];
