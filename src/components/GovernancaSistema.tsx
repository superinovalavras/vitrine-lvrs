import { Link } from "react-router-dom";

/**
 * Fim da pagina LVRS+ (fase 3): a governanca do Pacto e o elo com o Sistema
 * Municipal de Inovacao, explicado na pagina do Vale dos Ipes. Os fatos vem
 * da linha do tempo (src/data/milestones.ts).
 */
export default function GovernancaSistema() {
  return (
    <section id="governanca" className="bg-background py-20 sm:py-28" aria-label="Governança">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">Governança</p>
          <h2 className="mt-4 text-[clamp(26px,5vw,42px)] font-medium leading-[1.1] tracking-[-0.02em]">
            O Pacto se apoia no Sistema Municipal de Inovação.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] font-light leading-relaxed text-white/70">
            O Sistema Municipal de Ciência, Tecnologia, Inovação, Empreendedorismo e Ensino Superior existe
            desde 2011. Em 2024 ganhou o Prêmio de Inovação de Lavras e um novo Conselho de Inovação, o COCITIEIS,
            regulamentado por decreto em setembro de 2026.
          </p>
        </div>
        <Link
          to="/ecossistema/vale-dos-ipes#sistema-municipal"
          className="group rounded-3xl border border-white/10 bg-card p-7 transition-colors hover:border-accent/50 sm:p-8"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Vale dos Ipês</span>
          <h3 className="mt-3 text-[20px] font-semibold leading-snug">
            O que é o Sistema Municipal e como fazer parte dele
          </h3>
          <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-[gap] group-hover:gap-3.5">
            Conhecer o Sistema <span aria-hidden="true">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
