import { useLanguage } from "@/i18n/LanguageContext";

/**
 * O Premio de Inovacao dentro do Pacto (04/12/2026): saiu dos cards do
 * Ecossistema e veio para ca, a pedido do Ramon. Veste a identidade do site
 * do Premio (verde e o logo dele) e leva para premio.lvrs.com.br.
 */
export default function FaixaPremio() {
  const { L } = useLanguage();
  return (
    <section id="premio" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <a
          href="https://premio.lvrs.com.br"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={L("Prêmio Lavras de Inovação (abre o site em nova aba)", "Lavras Innovation Award (opens the site in a new tab)")}
          className="group relative grid items-center gap-8 overflow-hidden rounded-3xl border border-[#0d8049]/50 p-8 transition-colors hover:border-[#0d8049] sm:p-10 md:grid-cols-[auto_1fr_auto]"
          style={{ background: "radial-gradient(120% 140% at 0% 0%, rgba(13,128,73,.55), transparent 60%), #06231a" }}
        >
          <img src="/marca/premio-branco.webp" alt="" loading="lazy" className="h-auto w-[240px] max-w-full" />
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3fd18a]">
              {L("Reconhecimento", "Recognition")}
            </span>
            <h3 className="mt-2 text-[clamp(22px,3vw,30px)] font-semibold leading-tight text-white">
              {L("Prêmio Lavras de Inovação", "Lavras Innovation Award")}
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">
              {L(
                "Reconhece pessoas, empresas e instituições que inovam em Lavras. Faz parte do Pacto.",
                "Recognizes people, companies and institutions that innovate in Lavras. Part of the Pact.",
              )}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 justify-self-start rounded-full bg-[#0d8049] px-5 py-3 text-[14px] font-semibold text-white transition-[gap] group-hover:gap-3.5 md:justify-self-end">
            {L("Ir para o site", "Visit the site")} <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>
    </section>
  );
}
