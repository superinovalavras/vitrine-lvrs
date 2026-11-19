import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CENTRO, LOCAIS, SEM_LOCAL, TIPOS, type Local, type TipoAtor } from "@/data/mapaAtores";

/**
 * Mapa dos atores do Vale dos Ipes (dados em src/data/mapaAtores.ts).
 * Leaflet + base escura da CARTO (gratuita, com atribuicao). Um pino por
 * local, com o numero de atores; o filtro por tipo apaga os outros pinos e
 * a lista ao lado leva o mapa ate o local.
 */

const COR = Object.fromEntries(TIPOS.map((t) => [t.id, t.cor])) as Record<TipoAtor, string>;
const TIPOS_USADOS = TIPOS.filter((t) => [...LOCAIS.flatMap((l) => l.atores), ...SEM_LOCAL].some((a) => a.tipo === t.id));

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function icone(local: Local, filtro: TipoAtor | null) {
  const atores = filtro ? local.atores.filter((a) => a.tipo === filtro) : local.atores;
  const cor = COR[(filtro ?? local.atores[0].tipo)];
  return L.divIcon({
    className: "mapa-pino-wrap",
    html: `<span class="mapa-pino" style="--c:${cor}"><b>${atores.length}</b></span>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -18],
  });
}

function popup(local: Local) {
  const itens = local.atores
    .map((a) => `<li><i style="background:${COR[a.tipo]}"></i>${esc(a.nome)}${a.desde ? ` <small>${a.desde}</small>` : ""}</li>`)
    .join("");
  return `<strong>${esc(local.nome)}</strong>${local.aprox ? '<em>Localização do campus</em>' : ""}<ul>${itens}</ul>`;
}

export default function MapaAtores() {
  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const pinos = useRef<Record<string, L.Marker>>({});
  const [filtro, setFiltro] = useState<TipoAtor | null>(null);

  useEffect(() => {
    if (!caixa.current || mapa.current) return;
    const m = L.map(caixa.current, { center: CENTRO, zoom: 14, scrollWheelZoom: false, attributionControl: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(m);
    LOCAIS.forEach((l) => {
      pinos.current[l.id] = L.marker([l.lat, l.lng], { icon: icone(l, null), title: l.nome, keyboard: true })
        .bindPopup(popup(l), { className: "mapa-popup", maxWidth: 300 })
        .addTo(m);
    });
    mapa.current = m;
    return () => {
      m.remove();
      mapa.current = null;
      pinos.current = {};
    };
  }, []);

  // Filtro: some com o pino que nao tem ator do tipo; os outros mostram so a contagem do tipo.
  useEffect(() => {
    const m = mapa.current;
    if (!m) return;
    LOCAIS.forEach((l) => {
      const p = pinos.current[l.id];
      const tem = !filtro || l.atores.some((a) => a.tipo === filtro);
      if (tem) {
        p.setIcon(icone(l, filtro));
        if (!m.hasLayer(p)) p.addTo(m);
      } else {
        p.remove();
      }
    });
  }, [filtro]);

  const irPara = (l: Local) => {
    const m = mapa.current;
    if (!m) return;
    m.flyTo([l.lat, l.lng], 16, { duration: 0.8 });
    window.setTimeout(() => pinos.current[l.id]?.openPopup(), 850);
    caixa.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const locais = useMemo(() => LOCAIS.filter((l) => !filtro || l.atores.some((a) => a.tipo === filtro)), [filtro]);
  const semLocal = SEM_LOCAL.filter((a) => !filtro || a.tipo === filtro);

  return (
    <div className="mapa">
      <div className="mapa-filtros" role="group" aria-label="Filtrar por tipo">
        <button type="button" aria-pressed={filtro === null} onClick={() => setFiltro(null)}>Todos</button>
        {TIPOS_USADOS.map((t) => (
          <button key={t.id} type="button" aria-pressed={filtro === t.id} onClick={() => setFiltro(filtro === t.id ? null : t.id)}>
            <i style={{ background: t.cor }} aria-hidden="true" />
            {t.rotulo}
          </button>
        ))}
      </div>
      <div className="mapa-grid">
        <div ref={caixa} className="mapa-caixa" role="region" aria-label="Mapa de Lavras com os locais de inovação" />
        <div className="mapa-lista">
          {locais.map((l) => (
            <button key={l.id} type="button" className="mapa-local" onClick={() => irPara(l)}>
              <span className="mapa-local-nome">
                {l.nome}
                <small>{(filtro ? l.atores.filter((a) => a.tipo === filtro) : l.atores).length} no local</small>
              </span>
              <span className="mapa-local-atores">
                {l.atores.filter((a) => !filtro || a.tipo === filtro).map((a) => (
                  <span key={a.nome}><i style={{ background: COR[a.tipo] }} aria-hidden="true" />{a.nome}</span>
                ))}
              </span>
            </button>
          ))}
          {semLocal.length > 0 && (
            <div className="mapa-local mapa-local--sem">
              <span className="mapa-local-nome">Endereço a confirmar</span>
              <span className="mapa-local-atores">
                {semLocal.map((a) => (
                  <span key={a.nome}><i style={{ background: COR[a.tipo] }} aria-hidden="true" />{a.nome}</span>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
