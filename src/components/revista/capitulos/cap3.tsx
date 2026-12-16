import { Abre, Barras, Ficha, Foto, FotoCheia, Lista, Numeros, Conferir, type Pagina } from "../pecas";

export const CAP3: Pagina[] = [
  { id: "cap3-foto", titulo: "Capítulo 3", miolo: <FotoCheia src="funil" alt="Represa do Funil vista do alto, com água azul" legenda="Represa do Funil" /> },
  {
    id: "cap3",
    titulo: "Minas Gerais",
    miolo: (
      <Abre n="3" cor="turismo" titulo="Minas Gerais: escala, diversidade e estabilidade" lead="No coração do Brasil, Minas Gerais é um dos estados mais estratégicos do país para o investimento de longo prazo, sobretudo em sistemas alimentares, agronegócio, indústria e economia do conhecimento.">
        <p>Sua força não está em uma única especialização, e sim na integração de escala, diversidade, infraestrutura e capacidade institucional.</p>
        <p>Para empresas globais, Minas oferece uma combinação rara: peso econômico com equilíbrio operacional, sem concentração excessiva e com acesso direto aos principais mercados do país.</p>
      </Abre>
    ),
  },
  {
    id: "potencia-minas",
    titulo: "Potência em alimentos",
    miolo: (
      <div className="rv-miolo compacta rv-pilha cor-food">
        <h3>Potência em alimentos e agronegócio</h3>
        <p>Minas Gerais é líder nacional em produção de alimentos e agroindustrialização.</p>
        <ol className="rv-podio tres"><li><b>1º</b>produtor de café</li><li><b>1º</b>produtor de leite</li><li><b>1º</b>produtor de queijos e laticínios</li></ol>
        <div className="rv-cols">
          <Lista itens={["Entre os 5 maiores produtores de grãos (milho e soja)", "Forte presença em carne bovina, de frango e suína"]} />
          <Lista itens={["Milhares de unidades de processamento, de cooperativas a multinacionais"]} />
        </div>
        <Foto src="secagem" alt="Trabalhador revolve grãos de café no terreiro" legenda="Café Doce Fruto, secagem do café" className="sangra cresce" />
        <Numeros itens={[["50%", "do café do Brasil"], ["9 bilhões", "de litros de leite por ano"], ["US$ 25–30 bi", "de produção agropecuária por ano"]]} />
        <p>Minas Gerais não produz apenas commodities. É um polo de processamento e de valor agregado, com indústrias de alimentos focadas em qualidade, marca, rastreabilidade e inovação.</p>
      </div>
    ),
  },
  {
    id: "minas-em-numeros",
    titulo: "Minas Gerais em números",
    miolo: (
      <div className="rv-miolo compacta rv-pilha rv-entre cor-turismo">
        <h3>Minas Gerais em números</h3>
        <Ficha itens={[
          ["População, 2º estado mais populoso do Brasil", <Conferir>21,3 milhões</Conferir>],
          ["Participação na população do país", "cerca de 10%"],
          ["Território, maior que a França", "586.500 km²"],
          ["PIB", "US$ 180–200 bilhões"],
          ["Participação no PIB nacional", "9%"],
          ["PIB per capita", "US$ 8.500–9.000"],
          ["Municípios, o maior número do Brasil", "853"],
        ]} />
        <section>
          <p className="rv-lead menor">Uma das estruturas econômicas mais diversificadas do país</p>
          <Barras itens={[["Serviços", 60, "60%"], ["Indústria", 26, "25–27%"], ["Agronegócio", 14, "13–15%"]]} />
        </section>
        <p>Essa diversificação reduz a exposição às oscilações de cada setor e dá mais resiliência em períodos de crise, um fator decisivo para o investimento de longo prazo.</p>
      </div>
    ),
  },
  {
    id: "agroindustria",
    titulo: "Agroindústria e processamento",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <Foto src="verde-campo-fabrica" alt="Tanques e tubulações em uma fábrica de laticínios" legenda="Verde Campo, fabricante de laticínios saudáveis e naturais" className="sangra topo cresce" />
        <h3>Agroindústria e processamento de alimentos</h3>
        <div className="rv-cols">
          <div>
            <p>O estado abriga um ecossistema agroindustrial denso:</p>
            <Lista itens={["laticínios (queijos, derivados do leite e ingredientes);", "torrefação, cafés especiais e exportação;", "processamento de carnes e logística refrigerada;", "ingredientes e aditivos alimentares;", "embalagens, máquinas e insumos agrícolas."]} />
            <p>Assim se formam cadeias de valor completas, e as empresas podem ter produção, processamento, P&amp;D e logística no mesmo território.</p>
          </div>
          <div>
            <p>Principais setores industriais:</p>
            <Lista itens={["automotivo e autopeças;", "metalurgia e siderurgia;", "farmacêutico e biotecnologia;", "eletrônica e manufatura de precisão;", "energia e renováveis."]} />
            <p><em>O PIB industrial passa de US$ 45–50 bilhões por ano</em>, apoiado em corredores logísticos e na proximidade da base industrial de São Paulo.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "educacao-minas",
    titulo: "Educação, ciência e talento",
    miolo: (
      <div className="rv-miolo rv-pilha rv-entre rv-fundo-tech">
        <h3 className="grande">Educação, ciência e talento</h3>
        <p className="rv-lead menor">Minas Gerais tem um dos ecossistemas acadêmicos mais fortes da América Latina.</p>
        <dl className="rv-placar lado">
          <div><dt>300</dt><dd>instituições de ensino superior ou mais</dd></div>
          <div><dt>11</dt><dd>universidades federais</dd></div>
        </dl>
        <p className="rv-siglas">UFMG · UFV · UFLA · UFOP · UNIFEI</p>
        <div className="rv-cols">
          <p>A produção é forte em agronomia e ciência dos alimentos, biotecnologia, engenharia, medicina veterinária, dados e ciências aplicadas.</p>
          <p>Essa densidade educacional garante um fluxo contínuo de talentos e uma colaboração forte entre academia e indústria.</p>
        </div>
      </div>
    ),
  },
  {
    id: "logistica-minas",
    titulo: "Inovação e logística",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Infraestrutura de inovação</h3>
        <div className="rv-cols">
          <Lista itens={["Parques tecnológicos e hubs de inovação em todo o estado", "Forte colaboração entre universidade e indústria", "Ecossistemas de startups em crescimento em agtech, foodtech, indústria 4.0, saúde e biotecnologia"]} />
          <p>Minas Gerais une profundidade em pesquisa e inovação aplicada, sobretudo em alimentos, agricultura e processos industriais.</p>
        </div>
        <Foto src="colheita-ceu" alt="Colheitadeira pequena no horizonte, sob um céu azul enorme" className="sangra cresce" />
        <h3>Logística e conectividade</h3>
        <div className="rv-cols">
          <Lista itens={["Divisa com São Paulo, Rio de Janeiro e Espírito Santo", "Acesso direto aos maiores mercados consumidores do país", "Corredores rodoviários e ferroviários eficientes", "Proximidade de grandes portos (Santos, Rio de Janeiro e Vitória)", "Vários aeroportos com capacidade para carga"]} />
          <p>Minas Gerais tem posição estratégica no Sudeste do Brasil. Com ela, as empresas conseguem distribuir para todo o país a partir de um único estado.</p>
        </div>
      </div>
    ),
  },
  {
    id: "por-que-minas",
    titulo: "Por que Minas Gerais importa",
    miolo: (
      <div className="rv-miolo rv-pilha">
        <h3>Ambiente institucional e clima de investimento</h3>
        <div className="rv-cols">
          <div>
            <p>Minas Gerais é conhecida por:</p>
            <Lista itens={["estabilidade institucional;", "programas estruturados de atração de investimentos;", "cooperação entre os setores público e privado;", "políticas claras para a indústria e a inovação."]} />
          </div>
          <p>Para empresas internacionais, Minas costuma ser uma porta de entrada no Brasil menos complexa e mais previsível do que os grandes estados metropolitanos.</p>
        </div>
        <div className="rv-fecho turismo empurra">
          <h3>Por que Minas Gerais importa</h3>
          <ul className="rv-linhas"><li>Escala sem congestionamento</li><li>Diversidade sem fragmentação</li><li>Oportunidade com estabilidade</li></ul>
          <p>Nesse contexto, o Sul de Minas desponta como uma das regiões mais dinâmicas e inovadoras, reunindo sistemas alimentares, tecnologia, indústria e qualidade de vida.</p>
          <p>O próximo capítulo trata dessa região e explica por que ela se tornou um dos territórios mais promissores do Brasil para o futuro do alimento e a inovação agroindustrial.</p>
        </div>
      </div>
    ),
  },
];
