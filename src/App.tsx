import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import Invista from "./pages/Invista";
import Pacto from "./pages/Pacto";
import Secao, { EmObra } from "./pages/Secao";
import Atendimento from "./pages/Atendimento";
import ValeDosIpes from "./pages/ValeDosIpes";
import Sandbox from "./pages/Sandbox";
import VitrineVdi, { ItemVitrine } from "./pages/VitrineVdi";
import NotFound from "./pages/NotFound";
import RolaAoTrocar from "@/components/RolaAoTrocar";
import { ATENDIMENTO, NOTICIAS, REDIRECIONA, SECOES } from "@/data/menu";

const queryClient = new QueryClient();

/**
 * Paginas que ja tem conteudo e entram no lugar do "em construcao" enquanto
 * a fase delas nao chega. As demais rotas saem de src/data/menu.ts.
 */
const PRONTAS: Record<string, ReactNode> = {
  // O Pacto e o LVRS+ (fase 3): a pagina do Pacto, enxuta, mora aqui.
  "/ecossistema/lvrs": <Pacto />,
  "/ecossistema/vale-dos-ipes": <ValeDosIpes />,
  // Fase 4 (estrutura/fase-4.md). O Cinturao espera o site proprio.
  "/conexoes/vitrine-vdi": <VitrineVdi />,
  "/conexoes/sandbox": <Sandbox />,
};

/** Endereco antigo -> novo, mantendo ?busca e #ancora. */
function Redireciona({ para }: { para: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${para}${search}${hash}`} replace />;
}

/** Pagina que e outro site (Premio, SRI): quem digita o endereco vai para la. */
function SaiPara({ url }: { url: string }) {
  window.location.replace(url);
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
        <BrowserRouter>
          <RolaAoTrocar />
          <Routes>
            <Route path="/" element={<Invista />} />
            {SECOES.map((s) => (
              <Route key={s.slug} path={s.slug} element={<Secao secao={s} />} />
            ))}
            {SECOES.flatMap((s) =>
              s.paginas.map((p) => (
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
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
