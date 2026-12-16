import { Cog, Bot, Globe2, MessagesSquare, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/AnimatedSection";

const Services = () => {
  const services = [
    {
      num: "01",
      icon: Globe2,
      title: "Presença Digital",
      desc: "Fortaleça sua marca, amplie sua visibilidade e conquiste novas oportunidades no ambiente digital.",
      items: [
        "Criação de sites e landing pages.",
        "Gestão de Instagram e redes sociais.",
        "Planejamento e produção de conteúdo.",
        "SEO e posicionamento digital.",
      ],
    },
    {
      num: "02",
      icon: MessagesSquare,
      title: "Atendimento Digital",
      desc: "Organize seus canais de comunicação e proporcione uma experiência mais eficiente e humanizada.",
      items: [
        "Estruturação do WhatsApp Business.",
        "CRM e gestão de contatos.",
        "Padronização do atendimento.",
        "Integração de canais digitais.",
      ],
    },
    {
      num: "03",
      icon: Cog,
      title: "Desenvolvimento de Soluções Digitais",
      desc: "Transforme necessidades reais em sistemas e aplicações desenvolvidos para sua operação.",
      items: [
        "Sistemas personalizados.",
        "Aplicações web.",
        "Plataformas de gestão.",
        "Integrações de sistemas e APIs.",
      ],
    },
    {
      num: "04",
      icon: Bot,
      title: "Inteligência Artificial e Automação",
      desc: "Reduza tarefas repetitivas, conecte informações e melhore suas decisões com tecnologia inteligente.",
      items: [
        "Agentes de inteligência artificial.",
        "Automação de processos.",
        "Business Intelligence.",
        "Dashboards e análise de dados.",
      ],
    },
  ];

  return (
    <section id="servicos" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-ink-2 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <AnimatedSection animation="slideUp">
          <div className="section-label mb-5">O que fazemos</div>
          <h2 className="serif-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-5">
            Soluções digitais para cada etapa
            <br />
            <em>do seu negócio.</em>
          </h2>
          <p className="text-muted-foreground max-w-xl leading-relaxed mb-10 sm:mb-14 md:mb-16">
            Da presença online à automação de processos, conectamos estratégia,
            desenvolvimento e tecnologia.
          </p>
        </AnimatedSection>

        {/* Hairline grid */}
        <div className="grid sm:grid-cols-2 gap-px bg-border border border-border">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <AnimatedSection
                key={s.num}
                animation="slideUp"
                delay={i * 60}
                className="bg-ink-2"
              >
                <article className="group relative p-6 sm:p-8 md:p-9 h-full transition-colors hover:bg-ink-3">
                  <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-7">
                    {s.num} ——
                  </div>
                  <div className="w-12 h-12 mb-6 flex items-center justify-center border border-primary/25 bg-primary/[0.08] text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3 tracking-tight">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {s.desc}
                  </p>
                  <ul className="space-y-2.5">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span aria-hidden="true" className="mt-[0.65em] h-1 w-1 shrink-0 bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-gold-line opacity-0 group-hover:opacity-100 transition-opacity" />
                </article>
              </AnimatedSection>
            );
          })}
        </div>
        <div className="mt-10 border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div><h3 className="font-serif text-2xl text-foreground mb-2">Uma presença digital à altura da sua empresa</h3><p className="text-sm text-muted-foreground">Sites institucionais, landing pages e sites para clínicas, com estratégia e design sob medida.</p></div>
          <Button asChild variant="outline" className="shrink-0 tracking-normal"><Link to="/criacao-de-sites">Criação de sites<ArrowRight /></Link></Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
