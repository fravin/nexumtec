import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo from "@/components/Seo";
import { BlogPostCards, useRelatedBlogPosts } from "@/components/BlogReadings";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { coverUrl, formatDate, topicLabel, type BlogPost as Post } from "@/lib/blog";
import NotFound from "./NotFound";

const SITE_URL = "https://www.nexumtec.com.br";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("blog_posts").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
      if (error) throw error;
      return data as Post | null;
    },
  });
  const { data: relatedPosts = [] } = useRelatedBlogPosts(post?.topic, post?.slug);

  if (isLoading) return <main className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></main>;
  if (!post) return <NotFound />;

  const sources = (Array.isArray(post.sources) ? post.sources : []) as { title: string; url: string }[];
  const url = `${SITE_URL}/blog/${post.slug}`;
  const isWebsiteTopic = /site|landing page|presença digital/i.test(`${post.title} ${post.excerpt}`);
  const cta = isWebsiteTopic
    ? { title: "Quer transformar a presença digital do seu negócio?", text: "Conte o que sua empresa ou clínica precisa apresentar e receba uma orientação inicial da Nexum.", label: "Conversar sobre meu site", href: "/briefing?tipo=site" }
    : post.topic === "saude"
      ? { title: "Quer organizar a operação da sua clínica?", text: "Conte seu cenário de atendimento, faturamento ou gestão e receba um diagnóstico inicial da Nexum.", label: "Solicitar diagnóstico para minha clínica", href: "/briefing?tipo=sistema" }
      : { title: "Quer aplicar tecnologia com mais clareza?", text: "Conte onde sua empresa perde tempo com tarefas manuais e receba um diagnóstico inicial da Nexum.", label: "Solicitar Diagnóstico Gratuito", href: "/briefing" };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    url,
    mainEntityOfPage: url,
    inLanguage: "pt-BR",
    author: post.kind === "autoral"
      ? { "@type": "Person", "@id": `${SITE_URL}/sobre#flavio-de-souza`, name: "Flávio de Souza", url: `${SITE_URL}/sobre` }
      : { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(post.cover_path ? { image: coverUrl(post) } : {}),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return <>
    <Seo title={`${post.title} | Blog Nexum`} description={post.excerpt} path={`/blog/${post.slug}`} type="article" jsonLd={[articleJsonLd, breadcrumbJsonLd]} />
    <Header />
    <main className="bg-background pt-28">
      <article className="container max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/blog" className="inline-flex items-center gap-2 hover:text-primary min-h-11"><ArrowLeft className="h-4 w-4" />Blog</Link>
          <span aria-hidden="true">/</span>
          <span>{topicLabel(post.topic)}</span>
        </nav>
        <p className="text-xs uppercase font-semibold text-accent mt-6 mb-3">{post.kind === "autoral" ? "Artigo de Flávio de Souza" : topicLabel(post.topic)} · {formatDate(post.published_at)}</p>
        <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">{post.title}</h1>
        <p className="text-lg text-muted-foreground mt-5 leading-relaxed">{post.excerpt}</p>
        {post.cover_path && <img src={coverUrl(post)} alt="" className="w-full mt-10 border border-border" />}
        <div className="prose prose-slate max-w-none mt-10 prose-headings:font-serif prose-headings:font-normal prose-a:text-primary">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h1: "h2" }}>{post.content}</ReactMarkdown>
        </div>

        {post.kind === "autoral" && <aside className="mt-12 border-y border-border py-7">
          <p className="text-xs uppercase font-semibold text-primary mb-3">Sobre o autor</p>
          <h2 className="font-serif text-2xl text-foreground mb-2">Flávio de Souza</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Fundador da Nexum Tecnologia, com mais de 15 anos de experiência na área da saúde e tecnologia aplicada a dados, processos e soluções digitais.</p>
          <Link to="/sobre" className="inline-flex items-center gap-2 min-h-11 mt-3 text-sm text-primary hover:underline underline-offset-4">Conhecer sua trajetória<ArrowRight className="h-4 w-4" /></Link>
        </aside>}

        {sources.length > 0 && <aside className="mt-12 border-t border-border pt-6"><h2 className="text-xs uppercase font-semibold text-muted-foreground mb-3">Fontes</h2><ul className="space-y-2 text-sm">{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline break-words">{source.title}</a></li>)}</ul></aside>}

        <div className="mt-14 bg-secondary border border-border p-8">
          <h2 className="font-serif text-2xl text-foreground mb-3">{cta.title}</h2>
          <p className="text-sm text-muted-foreground mb-6">{cta.text}</p>
          <Button asChild variant="hero" className="min-h-12">
            <Link to={cta.href} onClick={() => window.__lovableEvents?.track?.("project.diagnostic_cta_clicked", { placement: "blog_post", topic: post.topic })}>{cta.label}<ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        {relatedPosts.length > 0 && <aside className="mt-16" aria-labelledby="related-posts-title">
          <h2 id="related-posts-title" className="font-serif text-3xl text-foreground mb-6">Continue lendo</h2>
          <BlogPostCards posts={relatedPosts} compact />
        </aside>}
      </article>
    </main>
    <Footer />
    <WhatsAppButton />
  </>;
}
