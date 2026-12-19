// Runs after `vite build`: writes dist/<route>/index.html with route-specific head tags
// and regenerates dist/sitemap.xml (static routes + every published blog post).
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";

const BASE = "https://www.nexumtec.com.br";
const MAX_PRERENDER_PAGES = 500;
const routes = [
  { path: "/", title: "Nexum Tecnologia | Presença digital, automação e inteligência para negócios e saúde", description: "Desenvolvimento de sites profissionais, sistemas sob medida, atendimento com IA e automação de processos para clínicas e empresas no Rio de Janeiro.", priority: "1.0" },
  { path: "/sobre", title: "Sobre a Nexum | Flávio de Souza, dados e tecnologia na saúde", description: "Conheça a história da Nexum Tecnologia e de Flávio de Souza: mais de 15 anos em saúde, dados e tecnologia aplicada para clínicas e empresas.", priority: "0.8" },
  { path: "/saude", title: "Tecnologia para Clínicas | Gestão de Glosas, IA e BI — Nexum", description: "Sistemas de faturamento, gestão de glosas, automação de atendimento com IA e BI para clínicas e hospitais. Menos retrabalho e mais receita recuperada.", priority: "0.9" },
  { path: "/negocios", title: "Automação de Processos e BI para Empresas | Nexum Tecnologia", description: "Automatize tarefas repetitivas, integre a NFSe Nacional e acompanhe indicadores em Power BI. Consultoria e desenvolvimento sob medida para sua operação.", priority: "0.9" },
  { path: "/criacao-de-sites", title: "Criação de Sites Profissionais no Rio de Janeiro | Nexum", description: "Sites institucionais, landing pages e sites para clínicas. Design responsivo e estrutura para SEO. Nexum Tecnologia no Rio de Janeiro, com atendimento remoto no Brasil.", priority: "0.9" },
  {
    path: "/sites-para-clinicas",
    title: "Sites para Clínicas e Consultórios | Nexum Tecnologia",
    description: "Criação de sites para clínicas e consultórios com especialidades, equipe, informações de atendimento e contato facilitado. Projetos sob medida no Rio de Janeiro e remotamente.",
    priority: "0.9",
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", "@id": `${BASE}/sites-para-clinicas#service`, name: "Criação de sites para clínicas e consultórios", url: `${BASE}/sites-para-clinicas`, provider: { "@id": `${BASE}/#organization` }, areaServed: "BR" },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Criação de sites", item: `${BASE}/criacao-de-sites` },
        { "@type": "ListItem", position: 3, name: "Sites para clínicas", item: `${BASE}/sites-para-clinicas` },
      ] },
    ],
  },
  { path: "/contato", title: "Contato | Criação de Sites no Rio de Janeiro — Nexum", description: "Fale com a Nexum Tecnologia: criação de sites profissionais no Rio de Janeiro para empresas e clínicas. Solicite um orçamento pelo formulário ou WhatsApp.", priority: "0.8" },
  { path: "/briefing", title: "Briefing de Projeto | Nexum Tecnologia", description: "Conte sobre o seu negócio em poucos minutos e receba uma conversa estratégica da Nexum sobre criação de sites, sistemas e automações.", priority: "0.6" },
  { path: "/blog", title: "Blog | Tecnologia, IA e Saúde — Nexum Tecnologia", description: "Notícias e análises sobre tecnologia, inteligência artificial e saúde hospitalar privada, com artigos de Flávio de Souza sobre como as empresas podem evoluir.", priority: "0.8", changefreq: "daily" },
];

function loadEnv() {
  try {
    for (const line of readFileSync(".env", "utf8").split("\n")) {
      const match = line.match(/^([A-Z_]+)\s*=\s*"?([^"]*)"?$/);
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
    }
  } catch { /* The build can still prerender the static routes. */ }
}

async function blogPosts() {
  loadEnv();
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [];
  try {
    const pageSize = 500;
    const posts = [];
    for (let offset = 0; ; offset += pageSize) {
      const response = await fetch(`${url}/rest/v1/blog_posts?select=id,slug,title,excerpt,kind,cover_path,updated_at,published_at&status=eq.published&order=published_at.desc,slug.asc&offset=${offset}&limit=${pageSize}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
      if (!response.ok) return [];
      const page = await response.json();
      posts.push(...page);
      if (page.length < pageSize) break;
    }
    return posts.map((post) => {
      const path = `/blog/${post.slug}`;
      const url = `${BASE}${path}`;
      const image = post.cover_path ? `${process.env.VITE_SUPABASE_URL}/functions/v1/blog-image?id=${encodeURIComponent(post.id)}` : undefined;
      return {
        path,
        title: `${post.title} | Blog Nexum`,
        description: post.excerpt || post.title,
        lastmod: (post.updated_at || post.published_at || "").slice(0, 10),
        priority: "0.7",
        type: "article",
        image,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt || post.title,
            datePublished: post.published_at,
            dateModified: post.updated_at,
            url,
            mainEntityOfPage: url,
            inLanguage: "pt-BR",
            author: post.kind === "autoral" ? { "@type": "Person", "@id": `${BASE}/sobre#flavio-de-souza`, name: "Flávio de Souza", url: `${BASE}/sobre` } : { "@id": `${BASE}/#organization` },
            publisher: { "@id": `${BASE}/#organization` },
            ...(image ? { image } : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${BASE}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      };
    });
  } catch { return []; }
}

const esc = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const json = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

function render(html, route) {
  const url = `${BASE}${route.path === "/" ? "/" : route.path}`;
  const title = esc(route.title);
  const description = esc(route.description);
  const structuredData = route.jsonLd ? `  <script type="application/ld+json">${json(route.jsonLd)}</script>\n` : "";
  let output = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${route.type || "website"}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<link rel="canonical"[^>]*>\s*/g, "");
  return output.replace("</head>", `  <link rel="canonical" href="${url}" />\n${structuredData}  </head>`);
}

const dist = resolve("dist");
const template = readFileSync(resolve(dist, "index.html"), "utf8");
const posts = await blogPosts();
const all = [...routes, ...posts];
for (const route of all.slice(0, MAX_PRERENDER_PAGES)) {
  const file = route.path === "/" ? resolve(dist, "index.html") : resolve(dist, `.${route.path}/index.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(template, route));
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((route) => `  <url>\n    <loc>${BASE}${route.path}</loc>\n${route.lastmod ? `    <lastmod>${route.lastmod}</lastmod>\n` : ""}    <changefreq>${route.changefreq || "weekly"}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`).join("\n")}\n</urlset>\n`;
writeFileSync(resolve(dist, "sitemap.xml"), sitemap);
console.log(`prerender-seo: ${Math.min(all.length, MAX_PRERENDER_PAGES)} pages; sitemap: ${all.length} URLs`);
