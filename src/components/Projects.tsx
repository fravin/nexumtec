import { AnimatedSection } from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type Case = {
  num: string;
  title: string;
  description: string;
  kpis: { value: string; label: string }[];
  stack: string[];
};

const Projects = () => {
  const cases: Case[] = [
    {
      num: "CASE 01",
      title: "Sistema de Faturamento e Gestão de Glosas",
      description:
        "Sistema web completo para gestão de faturamento de convênios, controle de glosas e analytics em tempo real. Substituiu planilhas e processos manuais por uma plataforma única e auditável.",
      kpis: [
        { value: "R$34k+", label: "Faturamento mensal sob controle" },
        { value: "260+", label: "Procedimentos catalogados" },
        { value: "100%", label: "Rastreabilidade de recursos" },
      ],
      stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Recharts"],
    },
    {
      num: "CASE 02",
      title: "Análise Preditiva de Vendas — R$77,5M analisados",
      description:
        "Rede de saúde sem visibilidade comercial e sem capacidade de antecipar tendências. Dashboard com BI e análise preditiva transformou a tomada de decisão da liderança.",
      kpis: [
        { value: "40%", label: "Ganho em eficiência" },
        { value: "R$77,5M", label: "Volume analisado" },
        { value: "204k", label: "Produtos mapeados" },
      ],
      stack: ["Power BI", "DAX", "SQL Server", "Modelagem de Dados"],
    },
    {
      num: "CASE 03",
      title: "Automação de WhatsApp com Agente de IA",
      description:
        "Agente de IA no WhatsApp atende dúvidas recorrentes 24/7, qualifica leads e passa para o humano só quando precisa — liberando a equipe das perguntas óbvias e agilizando o cliente.",
      kpis: [
        { value: "24/7", label: "Atendimento sem pausa" },
        { value: "0", label: "Erro de digitação" },
        { value: "↑Agilidade", label: "Resposta ao cliente" },
      ],
      stack: ["WhatsApp API", "OpenAI", "Node.js", "Webhooks"],
    },
    {
      num: "CASE 04",
      title: "Emissor de NFSe integrado à Nota Fiscal de Serviço Nacional",
      description:
        "Aplicação integrada à NFSe Nacional — o padrão unificado que centraliza a emissão de notas fiscais de serviço em um único ambiente. A conexão direta com esse serviço elimina o passo a passo manual no portal, reduz retrabalho e simplifica a emissão e o cancelamento de notas.",
      kpis: [
        { value: "Com poucos cliques", label: "Emissão de NFSe" },
        { value: "↓Retrabalho", label: "Emissão e cancelamento" },
        { value: "NFSe Nacional", label: "Integração direta" },
      ],
      stack: ["React", "TypeScript", "NFSe Nacional", "Node.js"],
    },
    {
      num: "CASE 05",
      title: "Gestão Completa para Clínica de Fisioterapia",
      description:
        "Sistema de agenda, prontuário eletrônico, pacotes de sessões e relatórios gerenciais — em produção, eliminando planilhas e controles manuais da clínica.",
      kpis: [
        { value: "0", label: "Planilhas remanescentes" },
        { value: "PDF", label: "Prontuário exportável" },
        { value: "24/7", label: "Acesso seguro com auth" },
      ],
      stack: ["React", "TypeScript", "Supabase", "Tailwind"],
    },

    {
      num: "CASE 06",
      title: "Estoque Hospitalar — Excel substituído por sistema web",
      description:
        "Controle de materiais migrado de uma planilha Excel suscetível a erros para uma aplicação web robusta com banco SQL, autenticação e relatórios precisos.",
      kpis: [
        { value: "↓100%", label: "Erros de lançamento manual" },
        { value: "Tempo real", label: "Visão de estoque" },
        { value: "↑Eficiência", label: "Em compras e auditoria" },
      ],
      stack: ["JavaScript", "HTML5/CSS3", "SQL", "GitHub"],
    },

  ];

  return (
    <section id="projetos" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-ink relative z-10">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <AnimatedSection animation="slideUp">
          <div className="section-label mb-5">Resultados comprovados</div>
          <h2 className="serif-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-5">
            Cases de <em>impacto real</em>
          </h2>
          <p className="text-muted-foreground max-w-xl leading-relaxed mb-10 sm:mb-14 md:mb-16">
            Projetos entregues com ROI mensurável. Números reais, contexto real,
            impacto real.
          </p>
        </AnimatedSection>

        <div className="flex flex-col gap-px bg-border border border-border">
          {cases.map((c, i) => (
            <AnimatedSection key={c.num} animation="slideUp" delay={i * 80}>
              <article className="grid md:grid-cols-[1fr_1.4fr] bg-ink-2 transition-colors hover:bg-ink-3">
                {/* Left */}
                <div className="p-6 sm:p-8 md:p-12 md:border-r border-border">
                  <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-4">
                    {c.num} ——
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-4 leading-tight">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.description}
                  </p>
                </div>

                {/* Right */}
                <div className="p-6 sm:p-8 md:p-12">
                  <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {c.kpis.map((k) => (
                      <div
                        key={k.label}
                        className="min-h-[92px] border border-border bg-ink p-4 text-center sm:min-h-[120px]"
                      >
                        <div className="serif-display mb-2 break-words text-[1.9rem] leading-none text-primary sm:text-3xl">
                          {k.value}
                        </div>
                        <div className="font-mono text-[0.58rem] leading-tight tracking-[0.06em] uppercase text-muted-foreground sm:text-[0.6rem] sm:tracking-[0.08em]">
                          {k.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.stack.map((t) => (
                      <span
                        key={t}
                        className="border border-accent/25 bg-accent/[0.06] px-2 py-1 font-mono text-[0.58rem] tracking-[0.05em] uppercase text-accent sm:px-2.5 sm:text-[0.62rem] sm:tracking-[0.06em]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection animation="slideUp">
          <div className="mt-8 border border-border bg-card p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
              Procurando criação de sites institucionais e landing pages?
              Conheça nossos modelos demonstrativos e inspire o seu projeto.
            </p>
            <Link
              to="/criacao-de-sites"
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:shrink-0"
            >
              Ver modelos de sites
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
