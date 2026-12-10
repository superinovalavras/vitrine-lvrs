import { useLanguage } from "@/i18n/LanguageContext";
import { t } from "@/i18n/translations";
import { PASSOS, WHATSAPP } from "@/data/invista";

/** "Traga sua empresa para Lavras" (maquete v1): fundo Agro, os cinco passos num cartao creme e o WhatsApp. */
export default function Traga() {
  const { lang, L } = useLanguage();
  const linhas = L("Traga sua|empresa para|Lavras.", "Bring your|company to|Lavras.").split("|");
  const msg = encodeURIComponent(L("Olá! Quero saber mais sobre investir em Lavras.", "Hello! I would like to know more about investing in Lavras."));
  return (
    <section className="v1-invista" id="invista">
      <div className="v1-wrap">
        <div>
          <h2 className="display">{linhas.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="cta">
            {L(
              "Terreno em distrito industrial, licenciamento rápido, sandbox regulatório e um ponto único de entrada.",
              "Land in an industrial district, fast-track licensing, a regulatory sandbox and a single point of entry.",
            )}
          </p>
        </div>
        <div className="lado">
          <ol>
            {PASSOS.map((p) => <li key={p.titulo.pt}><b>{t(p.titulo, lang)}</b><span>{t(p.texto, lang)}</span></li>)}
          </ol>
          <a className="botao" href={`https://wa.me/${WHATSAPP.numero}?text=${msg}`} target="_blank" rel="noopener noreferrer">
            {L("Falar pelo WhatsApp", "Chat on WhatsApp")}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
