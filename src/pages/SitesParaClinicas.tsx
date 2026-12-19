import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Check, HeartPulse, MapPin, MessageCircle, Search, ShieldCheck, Smartphone, Users } from "lucide-react";
import Seo from "@/components/Seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import AIChatbot from "@/components/AIChatbot";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BASE = "https://www.nexumtec.com.br";
const whatsapp = `https://wa.me/5521981466912?text=${encodeURIComponent("Olá, Nexum! Gostaria de conversar sobre um site para minha clínica ou consultório.")}`;

const essentials = [
  { icon: HeartPulse, title: "Serviços explicados com clareza", text: "Especialidades, procedimentos e formas de atendimento apresentados em linguagem compreensível, sem promessas indevidas." },
  { icon: Users, title: "Equipe e estrutura", text: "Formação, registro profissional quando aplicável, estrutura e identidade da clínica organizados para transmitir confiança." },
  { icon: CalendarCheck, title: "Caminho para agendar", text: "Botões visíveis para WhatsApp, formulário ou agenda online, conforme a rotina escolhida pela clínica." },
  { icon: Smartphone, title: "Experiência no celular", text: "Leitura confortável, navegação simples e áreas de toque adequadas para quem busca atendimento pelo telefone." },
  { icon: MapPin, title: "Informações de atendimento", text: "Endereço, regiões atendidas, horários, acessibilidade e orientações práticas apresentados sem ambiguidade." },
  { icon: Search, title: "Conteúdo bem estruturado", text: "Títulos, descrições, dados da organização e links internos que ajudam buscadores a compreender a clínica e seus serviços." },
];

const faqs = [
  { q: "O site já terá agendamento online?", a: "Somente se isso fizer sentido para a operação. O projeto pode usar um botão de WhatsApp, um formulário ou uma integração com agenda online. A escolha considera o fluxo da recepção e os serviços que a clínica já utiliza." },
  { q: "A Nexum produz os textos e as fotos?", a: "Materiais existentes podem ser aproveitados. Quando for necessário produzir conteúdo, o formato será definido na proposta. Todas as informações profissionais e os textos de saúde devem ser revisados e autorizados pela clínica." },
  { q: "O site seguirá as regras do meu conselho profissional?", a: "A estrutura é planejada para evitar promessas, exposição indevida e comunicação sensacionalista. A clínica e seus profissionais revisam o conteúdo e confirmam as orientações do conselho aplicável à sua atividade antes da publicação." },
  { q: "Meu site aparecerá em primeiro no Google?", a: "Não há garantia de posição ou de quantidade de contatos. O projeto pode incluir boas práticas técnicas, conteúdo e SEO local para facilitar a descoberta, mas indexação e posicionamento dependem de cada plataforma, da concorrência e da autoridade da marca." },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE}/sites-para-clinicas#service`,
  name: "Criação de sites para clínicas e consultórios",
  serviceType: "Sites institucionais e landing pages para clínicas, consultórios e profissionais da saúde",
  url: `${BASE}/sites-para-clinicas`,
  description: "Planejamento e desenvolvimento de sites para clínicas com apresentação de serviços, equipe, atendimento e caminhos de contato.",
  provider: { "@id": `${BASE}/#organization` },
  areaServed: { "@type": "Country", name: "Brasil" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: `${BASE}/` },
    { "@type": "ListItem", position: 2, name: "Criação de sites", item: `${BASE}/criacao-de-sites` },
    { "@type": "ListItem", position: 3, name: "Sites para clínicas", item: `${BASE}/sites-para-clinicas` },
  ],
};

export default function SitesParaClinicas() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return <div className="min-h-screen bg-background">
    <Seo
      title="Sites para Clínicas e Consultórios | Nexum Tecnologia"
      description="Criação de sites para clínicas e consultórios com especialidades, equipe, informações de atendimento e contato facilitado. Projetos sob medida no Rio de Janeiro e remotamente."
      path="/sites-para-clinicas"
      jsonLd={[serviceSchema, breadcrumbSchema]}
    />
    <Header />
    <main>
      <section className="pt-28 sm:pt-36 pb-20 md:pb-28 border-b border-border">
        <div className="container max-w-6xl mx-auto px-5 sm:px-8">
          <nav aria-label="Navegação estrutural" className="flex flex-wrap gap-2 items-center text-xs text-muted-foreground mb-10">
            <Link to="/" className="hover:text-primary">Início</Link><span aria-hidden="true">/</span>
            <Link to="/criacao-de-sites" className="hover:text-primary">Criação de sites</Link><span aria-hidden="true">/</span><span>Clínicas e consultórios</span>
          </nav>
          <div className="max-w-4xl">
            <AnimatedSection>
              <p className="text-xs uppercase font-semibold text-primary mb-5">Presença digital para saúde</p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight text-foreground">Sites para clínicas que <em className="text-primary">informam, acolhem e facilitam o contato.</em></h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mt-6 max-w-3xl">A Nexum planeja sites para organizar especialidades, equipe, estrutura e atendimento. O objetivo é ajudar cada visitante a entender a clínica e encontrar o próximo passo com clareza.</p>
            </AnimatedSection>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Button asChild variant="hero" size="lg" className="min-h-12"><Link to="/briefing?tipo=site" onClick={() => window.__lovableEvents?.track?.("project.diagnostic_cta_clicked", { placement: "clinic_sites_hero", topic: "presenca_digital" })}>Conversar sobre o site da clínica<ArrowRight /></Link></Button>
              <Button asChild variant="glass" size="lg" className="min-h-12"><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => window.__lovableEvents?.track?.("project.whatsapp_clicked", { placement: "clinic_sites_hero" })}><MessageCircle />Falar no WhatsApp</a></Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">Diagnóstico inicial sem compromisso · Conteúdo validado com a clínica · Projeto sob medida</p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-6xl mx-auto px-5 sm:px-8">
          <AnimatedSection><p className="text-xs uppercase font-semibold text-primary mb-4">Informação antes da ação</p><h2 className="font-serif text-3xl md:text-5xl text-foreground mb-5">O que uma pessoa precisa encontrar antes de entrar em contato</h2><p className="text-muted-foreground max-w-2xl leading-relaxed mb-12">Um site para clínica deve responder dúvidas reais e reduzir obstáculos. A estrutura nasce da jornada do paciente e da rotina da equipe, não de uma lista genérica de páginas.</p></AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {essentials.map(({ icon: Icon, title, text }) => <article key={title} className="bg-card p-7 sm:p-8"><Icon className="h-6 w-6 text-primary mb-6" /><h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-secondary border-y border-border">
        <div className="container max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-12">
          <AnimatedSection>
            <p className="text-xs uppercase font-semibold text-primary mb-4">Comunicação responsável</p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">Confiança sem promessas artificiais</h2>
            <p className="text-muted-foreground leading-relaxed">A apresentação da clínica deve ser clara e humana, sem explorar medo, expor histórias de pacientes ou prometer resultados. A clínica participa da revisão do conteúdo e confirma as orientações do conselho profissional aplicável.</p>
          </AnimatedSection>
          <div className="bg-background border border-border p-7 sm:p-9">
            <ShieldCheck className="h-7 w-7 text-accent mb-6" />
            <h3 className="font-serif text-2xl text-foreground mb-5">Cuidados previstos no projeto</h3>
            <ul className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              {["Revisão dos dados profissionais e das formas de atendimento.", "Formulários planejados para solicitar apenas as informações necessárias.", "Privacidade e permissões discutidas antes de integrações ou áreas restritas.", "Textos e imagens aprovados pela clínica antes da publicação.", "Modelos demonstrativos identificados como conceitos, nunca como trabalhos de clientes."].map((item) => <li key={item} className="flex gap-3"><Check className="h-4 w-4 text-accent mt-1 shrink-0" /><span>{item}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs uppercase font-semibold text-primary mb-4">Possibilidades visuais</p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-5">Veja formatos antes de definir o seu projeto</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">A vitrine reúne exemplos conceituais de sites institucionais e landing pages para diferentes profissionais da saúde. Eles servem como ponto de partida para conversarmos sobre conteúdo e identidade.</p>
          <Button asChild variant="outline" size="lg" className="min-h-12"><Link to="/criacao-de-sites#modelos-saude">Ver modelos demonstrativos<ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-card border-y border-border">
        <div className="container max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-10">Perguntas frequentes sobre sites para clínicas</h2>
          <Accordion type="single" collapsible>{faqs.map((faq, index) => <AccordionItem key={faq.q} value={`clinic-faq-${index}`}><AccordionTrigger className="text-left text-foreground py-5 hover:no-underline">{faq.q}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent></AccordionItem>)}</Accordion>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs uppercase font-semibold text-primary mb-4">Seu projeto começa pela operação</p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">Vamos organizar a presença digital da sua clínica?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">Conte como funciona seu atendimento, o que os pacientes mais perguntam e quais canais você já utiliza. A Nexum usa esse contexto para indicar uma estrutura adequada.</p>
          <Button asChild variant="hero" size="lg" className="min-h-12"><Link to="/briefing?tipo=site" onClick={() => window.__lovableEvents?.track?.("project.diagnostic_cta_clicked", { placement: "clinic_sites_final", topic: "presenca_digital" })}>Iniciar briefing do site<ArrowRight /></Link></Button>
        </div>
      </section>
    </main>
    <Footer /><WhatsAppButton /><ScrollToTop /><AIChatbot />
  </div>;
}
