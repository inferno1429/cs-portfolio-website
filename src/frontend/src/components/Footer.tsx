import { NAV_LINKS } from "@/data/portfolio";
import { Github, Linkedin, Twitter } from "lucide-react";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center font-bold text-sm text-primary">
                SV
              </div>
              <span className="font-semibold text-foreground">Santhosh V</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              CS Student building toward AI Product Engineering. Learning by
              building.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  data-ocid={`footer.${link.id}.link`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Connect
            </h3>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-ocid="footer.github.link"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-ocid="footer.linkedin.link"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://twitter.com/santhoshvdev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                data-ocid="footer.twitter.link"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <Twitter size={16} />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              santhosh.v@example.com
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {year} Santhosh V. Built with React &amp; TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
