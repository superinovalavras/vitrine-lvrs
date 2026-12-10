import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import Invista from "./pages/Invista";
import Secao, { EmObra } from "./pages/Secao";
import NotFound from "./pages/NotFound";
import RolaAoTrocar from "@/components/RolaAoTrocar";
import CabecalhoDaRota from "@/components/CabecalhoDaRota";
import { ATENDIMENTO, FERRAMENTAS, NOTICIAS, REDIRECIONA, SECOES } from "@/data/menu";

// A home e as paginas em construcao vem no pacote inicial; as paginas grandes
// so baixam quando a pessoa entra nelas.
const Ecossistema = lazy(() => import("./pages/Ecossistema"));
const Atendimento = lazy(() => import("./pages/Atendimento"));
const Sandbox = lazy(() => import("./pages/Sandbox"));
const VitrineVdi = lazy(() => import("./pages/VitrineVdi"));
const ItemVitrine = lazy(() => import("./pages/VitrineVdi").then((m) => ({ default: m.ItemVitrine })));
const Programas = lazy(() => import("./pages/Programas"));
const Vocacao = lazy(() => import("./pages/Vocacao"));

const queryClient = new QueryClient();

/**
 * Paginas que ja tem conteudo e entram no lugar do "em construcao" enquanto
 * a fase delas nao chega. As demais rotas saem de src/data/menu.ts.
 * Pagina nova aqui entra tambem em PAGINAS_PRONTAS (src/data/seo.ts), que a
 * tira do noindex e a poe no sitemap.
 */
const PRONTAS: Record<string, ReactNode> = {
  // Fase 4 (estrutura/fase-4.md). O Cinturao espera o site proprio.
  "/conexoes/vitrine-vdi": <VitrineVdi />,
  // Fase 5 (estrutura/empreenda.md).
  "/empreenda/trilha": <Programas />,
  "/conexoes/sandbox": <Sandbox />,
};

/** Endereco antigo -> novo, mantendo ?busca e #ancora (a ancora de quem chega vale mais que a do destino). */
function Redireciona({ para }: { para: string }) {
  const { search, hash } = useLocation();
  const [caminho, ancora] = para.split("#");
  return <Navigate to={`${caminho}${search}${hash || (ancora ? `#${ancora}` : "")}`} replace />;
}

/** Pagina que e outro site (Premio, SRI): quem digita o endereco vai para la. */
function SaiPara({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
}

/**
 * Mapa da repaginacao (19/11/2026): home, 5 secoes com as suas paginas,
 * Noticias e Atendimento. /pacto e /iniciativas viraram paginas de Ecossistema.
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <RolaAoTrocar />
          <CabecalhoDaRota />
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Invista />} />
            {/* Paginas das vocacoes (maquete v1, 10/12/2026): "Ver Agro/Food/Tech" da home. */}
            {(["agro", "food", "tech"] as const).map((v) => <Route key={v} path={`/por-que-lavras/${v}`} element={<Vocacao id={v} />} />)}
            {SECOES.filter((s) => !REDIRECIONA[s.slug]).map((s) => (
              <Route key={s.slug} path={s.slug} element={s.id === "ecossistema" ? <Ecossistema /> : <Secao secao={s} />} />
            ))}
            {/* O endereco antigo de cada ferramenta leva ao site dela. */}
            {FERRAMENTAS.map((p) => p.externo && <Route key={p.slug} path={p.slug} element={<SaiPara url={p.externo} />} />)}
            {SECOES.flatMap((s) =>
              s.paginas.filter((p) => !REDIRECIONA[p.slug]).map((p) => (
                <Route key={p.slug} path={p.slug} element={p.externo ? <SaiPara url={p.externo} /> : PRONTAS[p.slug] ?? <EmObra secao={s} pagina={p} />} />
              )),
            )}
            <Route path="/conexoes/vitrine-vdi/:id" element={<ItemVitrine />} />
            <Route path={NOTICIAS.slug} element={<EmObra pagina={{ titulo: NOTICIAS.titulo }} />} />
            <Route path={ATENDIMENTO.slug} element={<Atendimento />} />
            {Object.entries(REDIRECIONA).map(([de, para]) => (
              <Route key={de} path={de} element={<Redireciona para={para} />} />
            ))}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
