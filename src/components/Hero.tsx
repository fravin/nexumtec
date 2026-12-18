import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Globe2, MessagesSquare, Cog } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import heroVideo from "@/assets/videos/healthcare-data-loop.mp4.asset.json";
import heroPoster from "@/assets/videos/healthcare-data-poster.webp.asset.json";
import heroVideoVertical from "@/assets/videos/healthcare-data-vertical.mp4.asset.json";
import heroPosterVertical from "@/assets/videos/healthcare-data-vertical-poster.webp.asset.json";
import { useEffect, useState } from "react";

const useHeroMedia = () => {
  const get = () => {
    if (typeof window === "undefined") return { portrait: false, allowVideo: true };
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType ?? ""));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { portrait: window.matchMedia("(orientation: portrait)").matches, allowVideo: !slow && !reduced };
  };
  const [state, setState] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const on = () => setState(get());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return state;
};

const Hero = () => {
  const { portrait, allowVideo } = useHeroMedia();
  const videoSrc = portrait ? heroVideoVertical.url : heroVideo.url;
  const posterSrc = portrait ? heroPosterVertical.url : heroPoster.url;
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const pillars = [
    {
      icon: Globe2,
      title: "Presença Digital",
      desc: "Sites e redes sociais para fortalecer sua marca e conectar seu negócio a novos clientes.",
    },
    {
      icon: MessagesSquare,
      title: "Atendimento Digital",
      desc: "Canais e fluxos organizados para aproximar pessoas e melhorar o atendimento de clientes e pacientes.",
    },
    {
      icon: Cog,
      title: "Desenvolvimento de Soluções Digitais",
      desc: "Sistemas sob medida para simplificar a operação e apoiar o crescimento de clínicas e empresas.",
    },
    {
      icon: Bot,
      title: "Inteligência Artificial e Automação",
      desc: "IA e automações para reduzir tarefas repetitivas e dar mais tempo à equipe para o que importa.",
    },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 bg-background"
    >
      {/* Soft blue gradient + subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, hsl(210 33% 98%) 0%, hsl(210 38% 95%) 100%)",
        }}
      />
      {/* Media layer limited to the first screen so it never stretches over the stacked cards */}
      <div className="absolute inset-x-0 top-0 h-[100svh] min-h-[560px] pointer-events-none overflow-hidden">
        {allowVideo ? (
          <video
            key={videoSrc}
            className="h-full w-full object-cover object-center"
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <img src={posterSrc} alt="" aria-hidden="true" className="h-full w-full object-cover object-center" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background md:from-background/65 md:via-background/50 lg:from-background/55 lg:via-background/40" />
      </div>
      <div className="absolute inset-0 hero-grid-bg pointer-events-none opacity-60" />
      <div
        className="absolute pointer-events-none"
        style={{
          width: "min(900px, 110vw)",
          height: "min(600px, 80vw)",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, hsl(217 91% 60% / 0.10) 0%, transparent 65%)",
          top: "min(42%, 50svh)",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-6xl text-center">
        <AnimatedSection animation="slideUp" delay={0}>
          <span className="inline-flex max-w-full items-center justify-center gap-3 rounded-full border border-primary/25 bg-primary/[0.06] px-4 py-2 text-center text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-primary sm:px-5 sm:text-[0.68rem] sm:tracking-[0.22em]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Nexum Tecnologia · Rio de Janeiro
          </span>
        </AnimatedSection>

        <AnimatedSection animation="slideUp" delay={100}>
          <h1 className="serif-display mx-auto mb-8 max-w-5xl text-[2.2rem] leading-[1.14] text-foreground sm:text-[4rem] sm:leading-[1.04] md:text-[5.5rem] lg:text-[6.25rem]">
            Fortaleça sua <em>presença digital</em>. Transforme seu negócio com <em>tecnologia</em>.
          </h1>
        </AnimatedSection>

        <AnimatedSection animation="slideUp" delay={200}>
          <div className="mb-12">
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Criamos sites, gerenciamos redes sociais, estruturamos o atendimento digital e desenvolvemos sistemas,
              automações e soluções de inteligência artificial para clínicas e empresas.
            </p>
            <p className="mt-4 text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tecnologia que aproxima pessoas, simplifica processos e gera oportunidades.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slideUp" delay={300}>
          <div className="mb-20 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              variant="hero"
              size="lg"
              className="group w-full max-w-sm self-center whitespace-normal text-center leading-tight sm:w-auto"
            >
              <Link to="/briefing">
                Solicitar diagnóstico digital
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={() => scrollTo("#servicos")}
              className="w-full max-w-sm self-center whitespace-normal text-center leading-tight sm:w-auto"
            >
              Conhecer nossas soluções
            </Button>
          </div>
        </AnimatedSection>

        {/* Pillars grid */}
        <AnimatedSection animation="fadeIn" delay={500}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px border border-border bg-border text-left md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="flex flex-col gap-3 bg-card p-5 transition-colors hover:bg-secondary sm:p-6 md:p-7"
                >
                  <div className="w-11 h-11 flex items-center justify-center border border-primary/25 bg-primary/[0.06] text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-sm font-semibold text-foreground leading-snug tracking-tight">{p.title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Hero;
