import { Abre, Foto, FotoCheia, Lista, Numeros, type Pagina } from "../pecas";

export const CAP2: Pagina[] = [
  { id: "cap2-foto", titulo: "Capítulo 2", miolo: <FotoCheia src="colheitadeira" alt="Colheitadeira verde em plena colheita de grãos" /> },
  {
    id: "cap2",
    titulo: "Brasil, plataforma global",
    miolo: (
      <Abre n="2" cor="agro" titulo="Brasil: uma plataforma global para o futuro do alimento" lead="O Brasil ocupa uma posição única no sistema alimentar mundial. Poucos países reúnem, ao mesmo tempo, escala, biodiversidade, capacidade industrial, adoção de tecnologia e relevância de mercado.">
        <p>Na transformação global dos sistemas alimentares, o Brasil não é um fornecedor periférico: é um pilar estrutural.</p>
        <p>Para empresas e investidores atentos ao futuro do alimento, o país representa capacidade de produção e também uma plataforma de longo prazo para inovação, resiliência e crescimento.</p>
      </Abre>
    ),
  },
  {
    id: "pais-em-numeros",
    titulo: "O país em números",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-agro">
        <h3>Uma escala que importa e continua crescendo</h3>
        <p>O Brasil é um dos maiores países do mundo em território e em economia. Essa escala não é abstrata: ela se traduz em capacidade, diversificação e resiliência.</p>
        <Numeros itens={[
          ["203 milhões", "de pessoas"], ["8,5 milhões", "de km²: o 5º maior país do mundo"],
          ["US$ 2,1 trilhões", "de PIB"], ["10 maiores", "economias: o Brasil está entre elas"],
          ["85%", "da população em áreas urbanas"], ["110 milhões", "de pessoas na classe média"],
        ]} />
        <div className="rv-cols">
          <p className="rv-lead menor">Essa escala interna sustenta:</p>
          <Lista itens={["um grande mercado consumidor doméstico;", "economias regionais diversificadas;", "cadeias de suprimento nacionais com densidade industrial;", "estabilidade da demanda no longo prazo."]} />
        </div>
      </div>
    ),
  },
  {
    id: "potencia-global",
    titulo: "Brasil, potência global do alimento",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Brasil, potência global do alimento</h3>
        <p>O Brasil é um dos países produtores de alimentos mais relevantes do mundo, em volume e, cada vez mais, em segmentos de valor agregado.</p>
        <ol className="rv-podio">
          <li><b>1º</b>exportador de café</li><li><b>1º</b>exportador de açúcar</li><li><b>1º</b>exportador de suco de laranja</li>
          <li><b>1º ou 2º</b>exportador de soja</li><li><b>Top 3</b>em carne bovina e de frango</li>
        </ol>
        <div className="cor-agro">
          <Numeros itens={[
            ["48–50%", "das exportações do país vêm do agronegócio, aproximadamente"], ["US$ 160–170 bi", "exportados pelo agronegócio por ano, aproximadamente"],
            ["66 milhões", "de hectares de área cultivável"], ["35.000", "empresas ou mais na indústria de processamento de alimentos"],
          ]} />
        </div>
        <p className="rv-lead menor">Essa base dá ao Brasil algo que poucos países podem oferecer: segurança alimentar em escala, com capacidade de evoluir para uma produção movida a inovação.</p>
      </div>
    ),
  },
  {
    id: "lider",
    titulo: "De fornecedor a líder",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="vinhedo" alt="Fileiras de um vinhedo ao amanhecer" legenda="Alma Gerais, fileiras do vinhedo" className="sangra topo cresce" />
        <h3>De fornecedor de commodities a líder em sistemas alimentares</h3>
        <p>Historicamente, o setor de alimentos do Brasil foi associado às commodities. Essa realidade vem mudando rápido.</p>
        <div className="rv-cols">
          <div>
            <p>Nas últimas duas décadas, o país ampliou:</p>
            <Lista itens={["o processamento industrial de alimentos;", "as empresas de alimentos com marca própria;", "os produtos funcionais e voltados à saúde;", "as proteínas alternativas e os alimentos de base vegetal;", "a inovação em foodtech e agritech."]} />
          </div>
          <div>
            <p>O Brasil captura cada vez mais valor além da porteira, integrando produção, processamento, logística, marca e P&amp;D. Essa transição se apoia em:</p>
            <Lista itens={["uma ampla base industrial;", "uma demanda interna forte;", "um ecossistema crescente de startups e fornecedores de tecnologia."]} />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "mercado-consumidor",
    titulo: "Um mercado consumidor continental",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre rv-fundo-food">
        <h3 className="grande">Um mercado consumidor continental</h3>
        <p className="rv-lead menor">O Brasil é exportador global e também o maior mercado consumidor da América Latina.</p>
        <dl className="rv-placar um"><div><dt>US$ 250 bilhões</dt><dd>ou mais por ano em alimentos e bebidas</dd></div></dl>
        <div className="rv-cols">
          <Lista itens={["Varejo presente em todo o território nacional", "Distribuição em vários canais: grandes redes, food service, e-commerce e entrega rápida"]} />
          <div>
            <p>Esse mercado interno permite às empresas:</p>
            <Lista itens={["testar produtos em escala;", "validar inovações antes da expansão global;", "depender menos de mercados externos nas fases iniciais de crescimento."]} />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "inovacao-brasil",
    titulo: "Inovação, ciência e talento em escala",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre cor-tech">
        <h3 className="grande">Inovação, ciência e talento em escala</h3>
        <p>O Brasil construiu uma infraestrutura científica e educacional expressiva, que dá suporte ao futuro do alimento.</p>
        <Numeros itens={[
          ["2.600", "instituições de ensino superior ou mais"], ["300", "universidades públicas, aproximadamente"],
          ["14.000", "startups no país, aproximadamente"], ["1.500", "startups de agtech e foodtech, aproximadamente"],
        ]} />
        <div className="rv-cols">
          <div>
            <p>As universidades e instituições de pesquisa brasileiras têm papel decisivo em:</p>
            <Lista itens={["agronomia e ciência dos alimentos;", "biotecnologia;", "sustentabilidade e agricultura adaptada ao clima;", "nutrição e alimentos funcionais."]} />
          </div>
          <p>O investimento em P&amp;D é de cerca de 1,2% do PIB. Esse ecossistema gera um fluxo contínuo de talentos e de pesquisa aplicada.</p>
        </div>
      </div>
    ),
  },
  {
    id: "comercio",
    titulo: "Comércio e conexão com o mundo",
    miolo: (
      <div className="rv-miolo rv-pilha cor-agro">
        <h3>Comércio e conexão com o mundo</h3>
        <p className="rv-lead menor">O Brasil está profundamente integrado às redes globais de comércio.</p>
        <Numeros itens={[
          ["295 milhões", "de pessoas no Mercosul, aproximadamente"], ["30 portos", "de grande porte ou mais"],
          ["20 aeroportos", "internacionais ou mais"], ["3 parceiros", "principais: China, União Europeia e Estados Unidos"],
        ]} />
        <div className="rv-cols">
          <p>A posição geográfica do Brasil dá acesso eficiente à América do Sul, à América do Norte, à Europa e, cada vez mais, à Ásia.</p>
          <p>Para as empresas de alimentos, essa conectividade favorece estratégias de exportação diversificadas e cadeias de suprimento resilientes.</p>
        </div>
        <Foto src="vinhedo-alto" alt="Vinhedo visto do alto" legenda="Alma Gerais, vista aérea do vinhedo" className="sangra cresce" />
      </div>
    ),
  },
  {
    id: "por-que-brasil",
    titulo: "Por que o Brasil importa",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre">
        <h3 className="grande">Por que o Brasil importa para o futuro do alimento</h3>
        <p>O Brasil oferece uma combinação cada vez mais rara no cenário global do alimento:</p>
        <ul className="rv-linhas claras">
          <li>Escala sem esgotamento</li><li>Biodiversidade com capacidade industrial</li><li>Produção integrada à ciência</li><li>Um grande mercado interno somado ao alcance global</li>
        </ul>
        <p>À medida que os sistemas alimentares ficam mais complexos, as empresas procuram territórios que sustentem estratégias de longo prazo, e não só compras de curto prazo. O Brasil é um desses territórios.</p>
      </div>
    ),
  },
  {
    id: "cap2-fim",
    titulo: "Nem todas as regiões são iguais",
    miolo: (
      <div className="rv-cheia rv-sobre">
        <Foto src="lavoura-ceu" alt="Trator pulveriza a lavoura sob céu aberto" />
        <div>
          <blockquote>Mas, dentro do Brasil, nem todas as regiões são iguais</blockquote>
          <p className="rv-lead menor">Algumas se destacam por combinar alimento, tecnologia, indústria, talento e governança de forma mais concentrada e eficiente.</p>
          <p className="rv-lead menor">Uma delas fica no Sudeste, no estado de Minas Gerais.</p>
        </div>
      </div>
    ),
  },
];
