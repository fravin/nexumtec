import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { coverUrl, formatDate, topicLabel, type BlogPost } from "@/lib/blog";

export function useRelatedBlogPosts(topic?: string, excludeSlug?: string) {
  return useQuery({
    queryKey: ["blog-readings", topic, excludeSlug],
    enabled: Boolean(topic),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("status", "published")
        .eq("topic", topic!)
        .order("published_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return (data as BlogPost[]).filter((post) => post.slug !== excludeSlug).slice(0, 3);
    },
  });
}

export function BlogPostCards({ posts, compact = false }: { posts: BlogPost[]; compact?: boolean }) {
  return (
    <div className={`grid gap-px bg-border border border-border sm:grid-cols-2 ${compact ? "md:grid-cols-3" : "lg:grid-cols-3"}`}>
      {posts.map((post) => (
        <Link
          key={post.id}
          to={`/blog/${post.slug}`}
          className="bg-background p-6 flex flex-col hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {post.cover_path ? (
            <img src={coverUrl(post)} alt="" loading="lazy" className="w-full aspect-video object-cover mb-5 border border-border" />
          ) : (
            <div className="w-full aspect-video mb-5 bg-gradient-to-br from-primary/10 to-accent/20 border border-border flex items-center justify-center p-5 text-center">
              <span className="font-serif text-2xl text-primary">{topicLabel(post.kind === "autoral" ? "autoral" : post.topic)}</span>
            </div>
          )}
          <p className="text-[11px] uppercase font-semibold text-accent mb-2">
            {post.kind === "autoral" ? "Artigo de Flávio" : topicLabel(post.topic)} · {formatDate(post.published_at)}
          </p>
          <h3 className="font-serif text-2xl text-foreground leading-tight">{post.title}</h3>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">{post.excerpt}</p>
          <span className="inline-flex items-center gap-2 text-sm text-primary mt-5">Ler artigo<ArrowRight className="h-4 w-4" /></span>
        </Link>
      ))}
    </div>
  );
}

interface BlogReadingsProps {
  topic: string;
  title?: string;
  description?: string;
}

export default function BlogReadings({ topic, title = "Conteúdos para aprofundar", description = "Artigos e análises da Nexum relacionados a esta área." }: BlogReadingsProps) {
  const { data: posts = [], isLoading, isError } = useRelatedBlogPosts(topic);

  if (isError || (!isLoading && posts.length === 0)) return null;

  return (
    <section aria-label="Leituras relacionadas" className="py-16 sm:py-20 md:py-24 bg-background border-y border-border">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase font-semibold text-primary mb-4">Blog Nexum</p>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">{title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 min-h-11 text-sm text-primary hover:underline underline-offset-4">Ver todos os artigos<ArrowRight className="h-4 w-4" /></Link>
        </div>
        {isLoading ? <p className="text-sm text-muted-foreground">Carregando leituras...</p> : <BlogPostCards posts={posts} />}
      </div>
    </section>
  );
}
