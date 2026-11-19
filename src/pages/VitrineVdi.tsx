import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Pagina from "@/components/Pagina";
import NotFound from "@/pages/NotFound";
import { AREAS, ITENS_VDI, TIPOS, type ItemVdi, type TipoVdi } from "@/data/vitrineVdi";
import { ATENDIMENTO } from "@/data/menu";

/**
 * /conexoes/vitrine-vdi — fase 4 (estrutura/fase-4.md). Uma vitrine de
 * produtos: pesquisas, pesquisadores e startups do Vale dos Ipes, por isso
 * veste a cor do Vale (laranja). Busca, filtro por tipo e area, cards com
 * "Tenho interesse" (leva ao Atendimento ja com o item) e uma pagina por item.
 *
 * Os dados (src/data/vitrineVdi.ts) chegam depois; ate la, estado vazio.
 * Depois da fase A, a lista e editada no admin.
 */

const BASE = "/conexoes/vitrine-vdi";
const rotuloTipo = (t: TipoVdi) => TIPOS.find((x) => x.id === t)!.rotulo;
const rotuloArea = (a: string) => AREAS.find((x) => x.id === a)?.rotulo ?? a;
const linkInteresse = (it: ItemVdi) => `${ATENDIMENTO.slug}?interesse=${encodeURIComponent(`${rotuloTipo(it.tipo)}: ${it.nome}`)}`;
const sem = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function VitrineVdi() {
  const [tipo, setTipo] = useState<TipoVdi | "todos">("todos");
  const [area, setArea] = useState<string | null>(null);
  const [busca, setBusca] = useState("");

  const lista = useMemo(() => {
    const q = sem(busca.trim());
    return ITENS_VDI.filter((it) =>
      (tipo === "todos" || it.tipo === tipo) &&
      (!area || it.areas.includes(area as ItemVdi["areas"][number])) &&
      (!q || sem(`${it.nome} ${it.resumo} ${it.origem ?? ""}`).includes(q)),
    );
  }, [tipo, area, busca]);

  const conta = (t: TipoVdi | "todos") => (t === "todos" ? ITENS_VDI.length : ITENS_VDI.filter((i) => i.tipo === t).length);

  return (
    <Pagina titulo="Vitrine VDI" vertical="vale">
      <header className="ini-topo vv-topo">
        <div className="lv-wrap">
          <Link className="lv-tag" to="/conexoes">Conexões</Link>
          <h1>Vitrine VDI</h1>
          <p className="lv-lead">
            O jeito mais rápido e direto de achar oportunidades em Lavras: pesquisas, pesquisadores e startups do
            Vale dos Ipês. Encontrou o que procura? Diga que tem interesse e a gente faz a ponte.
          </p>
        </div>
      </header>

      <section className="lv-wrap vv">
        <div className="vv-barra">
          <div className="vv-tipos" role="group" aria-label="Tipo">
            {(["todos", ...TIPOS.map((t) => t.id)] as const).map((t) => (
              <button key={t} aria-pressed={tipo === t} onClick={() => setTipo(t)}>
                {t === "todos" ? "Tudo" : TIPOS.find((x) => x.id === t)!.plural}
                <span className="vv-conta">{conta(t)}</span>
              </button>
            ))}
          </div>
          <label className="vv-busca">
            <span className="sr-only">Buscar na vitrine</span>
            <input type="search" placeholder="Buscar por nome, tema ou instituição" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </label>
        </div>
        <div className="vv-areas" role="group" aria-label="Área">
          {AREAS.map((a) => (
            <button key={a.id} aria-pressed={area === a.id} onClick={() => setArea(area === a.id ? null : a.id)}>{a.rotulo}</button>
          ))}
        </div>

        {ITENS_VDI.length === 0 ? (
          <div className="vv-vazio">
            <span className="vv-vazio-icone" aria-hidden="true" />
            <h2>A vitrine está sendo montada.</h2>
            <p>As primeiras pesquisas, pesquisadores e startups entram em breve. Enquanto isso, conte o que você procura.</p>
            <Link className="lv-btn" to={ATENDIMENTO.slug}>Falar com o atendimento <span aria-hidden="true">→</span></Link>
          </div>
        ) : lista.length === 0 ? (
          <p className="vv-nada" role="status">Nada encontrado com esses filtros.</p>
        ) : (
          <ul className="vv-grade">
            {lista.map((it) => <Card key={it.id} item={it} />)}
          </ul>
        )}
      </section>
    </Pagina>
  );
}

function Marca({ item, grande }: { item: ItemVdi; grande?: boolean }) {
  return (
    <div className={`vv-marca${grande ? " vv-marca--g" : ""}`} data-tipo={item.tipo}>
      {item.imagem ? <img src={item.imagem} alt="" loading="lazy" /> : <span>{item.nome.slice(0, 2).toUpperCase()}</span>}
    </div>
  );
}

function Card({ item }: { item: ItemVdi }) {
  return (
    <li className="vv-card">
      <Marca item={item} />
      <div className="vv-card-txt">
        <span className="vv-tipo" data-tipo={item.tipo}>{rotuloTipo(item.tipo)}</span>
        <h3><Link to={`${BASE}/${item.id}`}>{item.nome}</Link></h3>
        {item.origem && <p className="vv-origem">{item.origem}</p>}
        <p>{item.resumo}</p>
        <div className="vv-tags">{item.areas.map((a) => <span key={a}>{rotuloArea(a)}</span>)}</div>
      </div>
      <Link className="lv-btn vv-interesse" to={linkInteresse(item)}>Tenho interesse</Link>
    </li>
  );
}

/** /conexoes/vitrine-vdi/:id — a pagina de um item. */
export function ItemVitrine() {
  const { id } = useParams();
  const item = ITENS_VDI.find((i) => i.id === id);
  if (!item) return <NotFound />;
  return (
    <Pagina titulo={item.nome} vertical="vale">
      <header className="ini-topo vv-topo">
        <div className="lv-wrap vv-item-topo">
          <Marca item={item} grande />
          <div>
            <Link className="lv-tag" to={BASE}>Vitrine VDI · {rotuloTipo(item.tipo)}</Link>
            <h1>{item.nome}</h1>
            {item.origem && <p className="vv-origem">{item.origem}</p>}
            <p className="lv-lead">{item.resumo}</p>
          </div>
        </div>
      </header>
      <section className="lv-wrap vv-item">
        <div>
          {item.texto?.map((t) => <p key={t}>{t}</p>)}
          <div className="vv-tags">{item.areas.map((a) => <span key={a}>{rotuloArea(a)}</span>)}</div>
        </div>
        <aside className="vv-item-lado">
          <Link className="lv-btn" to={linkInteresse(item)}>Tenho interesse <span aria-hidden="true">→</span></Link>
          {item.links?.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.rotulo} <span aria-hidden="true">↗</span></a>
          ))}
          <Link to={BASE} className="vv-voltar">← Voltar à vitrine</Link>
        </aside>
      </section>
    </Pagina>
  );
}
