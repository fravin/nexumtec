import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Sobre from "./pages/Sobre";
import Saude from "./pages/Saude";
import Negocios from "./pages/Negocios";
import CriacaoDeSites from "./pages/CriacaoDeSites";
import SitesParaClinicas from "./pages/SitesParaClinicas";
import Contato from "./pages/Contato";
import Briefing from "./pages/Briefing";
import GerenciarModelos from "./pages/GerenciarModelos";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import GerenciarBlog from "./pages/GerenciarBlog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/saude" element={<Saude />} />
            <Route path="/negocios" element={<Negocios />} />
            <Route path="/criacao-de-sites" element={<CriacaoDeSites />} />
            <Route path="/sites-para-clinicas" element={<SitesParaClinicas />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/briefing" element={<Briefing />} />
            <Route path="/gerenciar-modelos" element={<GerenciarModelos />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/gerenciar-blog" element={<GerenciarBlog />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
