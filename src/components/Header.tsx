import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Linkedin, Github, Download, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import nexumSymbol from "@/assets/nexum-symbol.png.asset.json";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [desktopGroup, setDesktopGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Início", href: "/" },
    { label: "Soluções", children: [
      { label: "Presença Digital", href: "/#servicos" },
      { label: "Atendimento Digital", href: "/#servicos" },
      { label: "Desenvolvimento de Soluções Digitais", href: "/#servicos" },
      { label: "Inteligência Artificial e Automação", href: "/#servicos" },
    ] },
    { label: "Segmentos", children: [
      { label: "Saúde", href: "/saude" },
      { label: "Negócios", href: "/negocios" },
    ] },
    { label: "Projetos", href: "/#projetos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Blog", href: "/blog" },
    { label: "Fale conosco", href: "/contato" },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileGroup(null);
  };

  useEffect(() => {
    closeMobileMenu();
  }, [location]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMobileMenu();
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onResize = () => { if (desktop.matches) closeMobileMenu(); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [isMobileMenuOpen]);

  const go = (href: string) => {
    closeMobileMenu();
    setDesktopGroup(null);
    if (href.startsWith("/#") && location.pathname === "/") {
      document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(href);
      if (!href.includes("#")) window.scrollTo(0, 0);
    }
  };

  const navLinkClass =
    "nav-inline font-mono text-[0.72rem] tracking-[0.18em] uppercase text-muted-foreground hover:text-primary transition-colors";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border"
          : "bg-background/80 backdrop-blur-md"
      }`}
    >
      <nav className="container mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="nav-inline flex items-center gap-2.5 font-serif text-xl sm:text-2xl tracking-wide text-foreground"
          aria-label="Nexum Tecnologia"
        >
          <img
            src={nexumSymbol.url}
            alt=""
            aria-hidden="true"
            className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
          />
          <span className="font-semibold">Nexum</span>
          <em className="italic font-medium text-primary">Tecnologia</em>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden xl:flex items-center gap-4">
          {navItems.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <DropdownMenu modal={false} open={desktopGroup === item.label} onOpenChange={(open) => setDesktopGroup(open ? item.label : null)}>
                  <DropdownMenuTrigger asChild>
                    <button className={`${navLinkClass} inline-flex items-center gap-1 min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}>
                      {item.label}<ChevronDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="max-w-[calc(100vw-2rem)] rounded-sm border-border bg-background p-2">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.label} asChild>
                        <Link to={child.href} onClick={(event) => { event.preventDefault(); go(child.href); }} className="min-h-11 max-w-sm whitespace-normal text-sm text-muted-foreground focus:bg-secondary focus:text-primary">
                          {child.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to={item.href} onClick={(event) => { event.preventDefault(); go(item.href); }} className={`${navLinkClass} inline-flex items-center min-h-11`}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="hidden xl:flex items-center gap-2">
          <a
            href="https://www.linkedin.com/in/flaviodesouza10/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="nav-inline p-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/flaviodesouza10"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="nav-inline p-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a href="/cv-flavio-admilson.pdf" download="CV-Flavio-Admilson.pdf">
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4" />
              CV
            </Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="xl:hidden p-2 text-foreground"
          ref={toggleRef}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => { if (isMobileMenuOpen) closeMobileMenu(); else setIsMobileMenuOpen(true); }}
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="xl:hidden max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="container mx-auto px-5 py-5 flex flex-col gap-1">
            {navItems.map((item) => item.children ? (
              <Collapsible key={item.label} open={mobileGroup === item.label} onOpenChange={(open) => setMobileGroup(open ? item.label : null)}>
                <CollapsibleTrigger className="flex w-full items-center justify-between min-h-11 text-left text-xs tracking-[0.18em] uppercase text-muted-foreground hover:text-primary py-3 px-2">
                  {item.label}<ChevronDown className={`h-4 w-4 transition-transform ${mobileGroup === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-2 border-l border-border pl-3">
                  {item.children.map((child) => (
                    <Link key={child.label} to={child.href} onClick={(event) => { event.preventDefault(); go(child.href); }} className="flex items-center min-h-11 text-sm text-muted-foreground hover:text-primary py-3 px-2">
                      {child.label}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <Link key={item.label} to={item.href} onClick={(event) => { event.preventDefault(); go(item.href); }} className="flex items-center min-h-11 text-left text-xs tracking-[0.18em] uppercase text-muted-foreground hover:text-primary py-3 px-2">
                {item.label}
              </Link>
            ))}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-border mt-3">
              <a href="/cv-flavio-admilson.pdf" download="CV-Flavio-Admilson.pdf">
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" /> CV
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
