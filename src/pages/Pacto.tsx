import { t } from "@/i18n/translations";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import MenuSite from "@/components/MenuSite";
import { useLanguage } from "@/i18n/LanguageContext";
import BarraFina from "@/components/BarraFina";
import { AbaPactoProvider, useAbaPacto } from "@/context/AbaPactoContext";
import FaixaProjetos from "@/components/FaixaProjetos";
import ProjetosDaAba from "@/components/ProjetosDaAba";
import PactoSection from "@/components/PactoSection";
import HeroPacto from "@/components/HeroPacto";
import Vision2040Section from "@/components/Vision2040Section";
import Footer from "@/components/Footer";
import GovernancaSistema from "@/components/GovernancaSistema";
import FaixaPremio from "@/components/FaixaPremio";

/** Secoes que so existem na aba Pacto; um link para elas leva a aba Pacto. */
const SECOES_DO_PACTO = ["pacto", "vision-2040", "projetos", "governanca", "premio"];

/** Fim das abas de missao: volta ao Pacto completo ou vai a home, que fala com quem investe. */
function AtalhosDaAba() {
  const { L } = useLanguage();
  const { setAtiva } = useAbaPacto();
  const irAoPacto = () => {
    setAtiva("pacto");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <section className="bg-background pb-24 pt-8">
      <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:px-6 md:grid-cols-2">
        <button
          type="button"
          onClick={irAoPacto}
          className="group rounded-3xl border border-white/10 bg-card p-7 text-left transition-colors hover:border-accent/50 sm:p-8"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{L("O Pacto", "The Pact")}</span>
          <h3 className="mt-3 text-[20px] font-semibold leading-snug">
            {L("A estratégia completa, a história e os 12 projetos", "The full strategy, the history and the 12 projects")}
          </h3>
          <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-[gap] group-hover:gap-3.5">
            {L("Ver o Pacto", "See the Pact")} <span aria-hidden="true">→</span>
          </span>
        </button>
        <Link
          to="/"
          className="group rounded-3xl border border-white/10 bg-card p-7 transition-colors hover:border-accent/50 sm:p-8"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{L("Invista", "Invest")}</span>
          <h3 className="mt-3 text-[20px] font-semibold leading-snug">
            {L("Por que trazer sua empresa para Lavras", "Why bring your company to Lavras")}
          </h3>
          <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-[gap] group-hover:gap-3.5">
            {L("Falar com a Prefeitura", "Talk to City Hall")} <span aria-hidden="true">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/**
 * /ecossistema/lvrs — o LVRS+, que e o Pacto Lavras pela Inovacao (fase 3).
 * Era o site que estava no ar ate 05/10/2026, depois /pacto.
 *
 * Sairam daqui, porque passaram a morar em outras paginas:
 * - os cards dos programas (IniciativasSection) -> /iniciativas
 * - Por que investir, Soft landing e Contato -> / (Invista)
 * - Sobre Lavras, Localizacao e o painel Dados da cidade -> / (Invista): os
 *   numeros, as distancias e a infraestrutura ja estao na home
 *
 * Precisa ser um componente separado porque le a aba do contexto, e quem
 * consome tem que estar dentro do provider.
 */
const Pagina = () => {
  const { setAtiva } = useAbaPacto();

  // O rodape aponta para secoes que so existem na aba Pacto. Vindo de outra
  // aba, troca para o Pacto e rola ate a secao depois que ela aparece.
  useEffect(() => {
    const aoMudar = () => {
      const id = window.location.hash.slice(1);
      if (!SECOES_DO_PACTO.includes(id)) return;
      setAtiva("pacto");
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    };
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, [setAtiva]);

  return (
    // A cor e sempre a do Pacto (amarelo): as missoes sao do Pacto, nao verticais.
    <div id="topo" data-vertical="pacto" data-tema="marca" className="min-h-screen bg-background">
      <a href="#conteudo" className="skip-to-content">
        Pular para o conteúdo
      </a>
      <MenuSite />
      {/* A BarraFina continua: e ela que troca de aba longe do hero. Agora
          encaixa logo abaixo da barra do ecossistema. */}
      <BarraFina />
      <main id="conteudo">
        <ConteudoPacto />
      </main>
      <Footer />
    </div>
  );
};

/** Hero, abas e secoes do Pacto, sem menu nem rodape: tambem entra na pagina do Ecossistema. */
function MioloPacto() {
  const { ativa } = useAbaPacto();
  return (
    <>
        <HeroPacto />
        <ProjetosDaAba />
        {/* O conteudo geral do Pacto so aparece na aba Pacto (05/10/2026): igual
            em todas as abas, trocar de aba parecia nao mudar nada. As abas de
            missao ficam com o hero, os projetos da missao e um atalho. */}
        {ativa === "pacto" ? (
          <>
            {/* LVRS+ = o Pacto, como politica publica (fase 3, 19/11/2026):
                explicacao e governanca, visao + missoes + macrodesafios, os 12
                projetos e o elo com o Sistema Municipal. Contexto global,
                linha do tempo (foi para o Vale dos Ipes), Ecossistema e Galeria sairam. */}
            <PactoSection />
            <Vision2040Section />
            <FaixaProjetos />
            <GovernancaSistema />
            {/* O Premio saiu dos cards do Ecossistema e mora aqui (04/12/2026). */}
            <FaixaPremio />
          </>
        ) : (
          <AtalhosDaAba />
        )}
    </>
  );
}

export function ConteudoPacto() {
  return <MioloPacto />;
}

/** O Pacto dentro da pagina do Ecossistema: com o proprio provider das abas e o amarelo do Pacto. */
export function PactoEmbutido() {
  return (
    <AbaPactoProvider>
      <div data-vertical="pacto" data-tema="marca" className="bg-background text-foreground">
        <MioloPacto />
      </div>
    </AbaPactoProvider>
  );
}

const Pacto = () => (
  <AbaPactoProvider>
    <Pagina />
  </AbaPactoProvider>
);

export default Pacto;
