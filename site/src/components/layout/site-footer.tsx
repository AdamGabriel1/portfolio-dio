import Link from "next/link";
import { Github, Linkedin, Mail, Hexagon } from "lucide-react";
import { trails } from "@/data/trails";

const SOCIAL = [
  {
    href: "https://github.com/AdamGabriel1",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://www.linkedin.com/in/adam-gabriel-b9479b2a6/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "mailto:adamgabriel289@gmail.com",
    label: "E-mail",
    icon: Mail,
  },
];

export function SiteFooter() {
  return (
    <footer
      className="mt-auto border-t border-border/60 bg-background"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary/15 ring-1 ring-primary/30 text-primary">
                <Hexagon className="size-4" strokeWidth={2.5} />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight">
                Portfólio DIO
              </span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground text-pretty">
              Portfólio profissional de 47 projetos da Digital Innovation One,
              cobrindo Backend, Frontend, Fullstack, IA, Segurança, DevOps,
              Grafos e Blockchain.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Navegação do rodapé" className="space-y-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Páginas
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/projetos"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Projetos
                </Link>
              </li>
              <li>
                <Link
                  href="/trilhas"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Trilhas
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sobre
                </Link>
              </li>
              <li>
                <Link
                  href="/certificados"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Certificados
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Trilhas temáticas" className="space-y-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Trilhas
            </h3>
            <ul className="space-y-1.5 text-sm">
              {trails.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/trilhas/${t.slug}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/trilhas"
                  className="text-primary transition-colors hover:text-primary/80"
                >
                  Ver todas →
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Adam Gabriel — Portfólio DIO. Construído com Next.js
            16, TypeScript e Tailwind CSS 4.
          </p>
          <p>
            <span className="font-mono">47 projetos · 365+ certificações · 11 trilhas</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
