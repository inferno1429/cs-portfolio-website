import { useTheme } from "@/contexts/ThemeContext";
import { NAV_LINKS } from "@/data/portfolio";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(["hero", ...SECTION_IDS]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
            aria-label="Go to top"
          >
            <div className="px-3 h-9 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center font-bold text-sm text-primary transition-all group-hover:bg-primary/30 group-hover:shadow-glow-sm">
              Portfolio
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                data-ocid={`nav.${link.id}.link`}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              data-ocid="nav.toggle"
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="https://example.com/resume.pdf"
              data-ocid="nav.resume.button"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-lg border border-primary/60 text-primary hover:bg-primary/10 hover:border-primary transition-all hover:shadow-glow-sm"
            >
              <FileText size={14} />
              Resume
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              data-ocid="nav.toggle"
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                data-ocid={`nav.${link.id}.link`}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  activeSection === link.id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://example.com/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary"
            >
              <FileText size={14} />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
