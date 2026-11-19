import { useEffect, useState, type FormEvent } from "react";
import { Reveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { comEnfase } from "@/i18n/enfase";
import { t } from "@/i18n/translations";
import { EMAIL_CONTATO, PORTAS, PORTAS_ORDEM, SECRETARIO, WHATSAPP, type Porta } from "@/data/invista";

export default function Contato({ porta, mensagem }: { porta: Porta | null; mensagem?: string }) {
  const { lang, L } = useLanguage();
  const [setor, setSetor] = useState<string>(porta ?? "agro");
  useEffect(() => { if (porta) setSetor(porta); }, [porta]);

  // Sem servidor por tras: o formulario monta o e-mail e abre o programa de
  // e-mail da pessoa, ja endereçado a Superintendencia.
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const linhas = [
      `${L("Nome", "Name")}: ${f.get("nome")}`,
      `${L("Empresa", "Company")}: ${f.get("empresa")}`,
      `E-mail: ${f.get("email")}`,
      `${L("País", "Country")}: ${f.get("pais") || "-"}`,
      `${L("Setor", "Sector")}: ${f.get("setor")}`,
      `${L("Fase", "Stage")}: ${f.get("fase")}`,
      "",
      String(f.get("mensagem") || ""),
    ];
    const assunto = `${L("Investimento em Lavras", "Investing in Lavras")} — ${f.get("empresa")}`;
    window.location.href = `mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(linhas.join("\n"))}`;
  };

  const fases = [
    L("Explorando territórios", "Exploring locations"),
    L("Comparando cidades", "Comparing cities"),
    L("Pronto para visitar", "Ready to visit"),
    L("Expansão de operação existente", "Expanding an existing operation"),
  ];

  return (
    <section className="lv-sec escura" id="contato" style={{ borderTop: "1px solid var(--borda)", scrollMarginTop: 44 }}>
      <div className="lv-wrap inv-ct-grid">
        <Reveal>
          <span className="lv-tag">{L("Vamos conversar", "Let's talk")}</span>
          <h2 className="lv-h2">
            {comEnfase(L("Lavras está pronta. O próximo passo é uma conversa.", "Lavras is ready. The next step is a conversation."), L("uma conversa", "a conversation"))}
          </h2>
          <p className="lv-lead" style={{ marginBottom: 28 }}>
            {L("Superintendência de Inovação · Secretaria de Desenvolvimento Econômico, Urbanismo e Inovação de Lavras.", "Innovation Office · Lavras Department of Economic Development, Urban Planning and Innovation.")}
          </p>
          {/* O secretario, com foto, para o contato ficar mais proximo (autorizado em 19/11/2026). */}
          <div className="inv-secretario">
            {SECRETARIO.foto ? <img src={SECRETARIO.foto} alt="" /> : <span className="sem-foto" aria-hidden="true">{SECRETARIO.nome[0]}</span>}
            <span><b>{SECRETARIO.nome}</b><span>{SECRETARIO.cargo}</span></span>
          </div>
          <div className="inv-opcoes">
            <a className="inv-op" href={`https://wa.me/${WHATSAPP.numero}`} target="_blank" rel="noopener noreferrer">
              <span className="i" aria-hidden="true">✆</span>
              <span><b>WhatsApp</b><span>{WHATSAPP.exibicao}</span></span>
            </a>
            <a className="inv-op" href={`mailto:${EMAIL_CONTATO}`}>
              <span className="i" aria-hidden="true">@</span>
              <span><b>E-mail</b><span>{EMAIL_CONTATO}</span></span>
            </a>
            <a className="inv-op" href={`mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(L("Quero agendar uma visita a Lavras", "I'd like to schedule a visit to Lavras"))}`}>
              <span className="i" aria-hidden="true">◷</span>
              <span>
                <b>{L("Agendar uma visita", "Schedule a visit")}</b>
                <span>{L("Conheça as áreas industriais, a UFLA e as empresas instaladas", "See the industrial areas, UFLA and the companies already here")}</span>
              </span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <form className="inv-form" onSubmit={enviar}>
            <b style={{ fontSize: "1.1rem" }}>{L("Conte sobre o seu projeto", "Tell us about your project")}</b>
            <div className="inv-dupla">
              <label>{L("Nome", "Name")}<input name="nome" required autoComplete="name" /></label>
              <label>{L("Empresa", "Company")}<input name="empresa" required autoComplete="organization" /></label>
            </div>
            <div className="inv-dupla">
              <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
              <label>{L("País", "Country")}<input name="pais" autoComplete="country-name" /></label>
            </div>
            <label>{L("Setor", "Sector")}
              <select name="setor" value={setor} onChange={(e) => setSetor(e.target.value)}>
                {PORTAS_ORDEM.map((id) => <option key={id} value={id}>{t(PORTAS[id].rotulo, lang)}</option>)}
                <option value="outro">{L("Outro", "Other")}</option>
              </select>
            </label>
            <label>{L("Fase do investimento", "Investment stage")}
              <select name="fase">{fases.map((f) => <option key={f}>{f}</option>)}</select>
            </label>
            <label>{L("Mensagem", "Message")}<textarea name="mensagem" rows={3} defaultValue={mensagem} key={mensagem} /></label>
            <button className="lv-btn" type="submit">{L("Enviar", "Send")}</button>
            <span className="obs">
              {L("Abre o seu programa de e-mail com a mensagem pronta.", "Opens your e-mail app with the message ready.")}
            </span>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
