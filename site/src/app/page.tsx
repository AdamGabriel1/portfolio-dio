import Link from "next/link";
import {
  ArrowRight,
  Github,
  Linkedin,
  Sparkles,
  Terminal,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { KpiGrid } from "@/components/portfolio/kpi-grid";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { ProjectCard } from "@/components/portfolio/project-card";
import { TrailCard } from "@/components/portfolio/trail-card";
import { SkillBadge } from "@/components/portfolio/skill-badge";
import { trails } from "@/data/trails";
import { topProjects, topSkills, KPI, formatLOC } from "@/lib/portfolio";

const STACK_WITH_LEVEL: { name: string; level: "Avançado" | "Intermediário" | "Básico" }[] = [
  { name: "TypeScript", level: "Avançado" },
  { name: "Node.js", level: "Avançado" },
  { name: "Java / Spring", level: "Intermediário" },
  { name: "Python", level: "Intermediário" },
  { name: "React", level: "Intermediário" },
  { name: "Angular", level: "Intermediário" },
  { name: "C# / .NET", level: "Intermediário" },
  { name: "Solidity", level: "Básico" },
  { name: "Neo4j / Cypher", level: "Intermediário" },
  { name: "Docker / IaC", level: "Intermediário" },
  { name: "OpenAI / Azure AI", level: "Intermediário" },
  { name: "Segurança Ofensiva", level: "Intermediário" },
];

const LEVEL_COLOR: Record<string, string> = {
  Avançado: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  Intermediário: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
  Básico: "bg-zinc-500/15 text-zinc-400 ring-zinc-500/30",
};

export default function HomePage() {
  const featured = topProjects(6);
  const skills = topSkills(12);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section
        className="relative overflow-hidden border-b border-border/60"
        aria-label="Apresentação"
      >
        <div className="absolute inset-0 bg-radial-amber" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(60%_50%_at_50%_0%,#000_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="mb-5 border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              <Sparkles className="size-3.5" />
              Portfólio profissional · 365+ certificações DIO
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              Fullstack Engineer ·{" "}
              <span className="bg-gradient-to-br from-amber-300 via-amber-500 to-amber-600 bg-clip-text text-transparent">
                Node · TypeScript · Java
              </span>{" "}
              · Neo4j · Segurança & IA Aplicada
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground text-pretty sm:text-lg md:text-xl">
              Portfólio de 47 projetos práticos cobrindo Backend, Frontend,
              Fullstack, IA, Segurança, DevOps e Grafos — organizados em 11
              trilhas temáticas para recrutadores e clientes.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6">
                <Link href="/projetos">
                  Explorar 47 projetos
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-6"
              >
                <Link href="/trilhas">Ver 11 trilhas temáticas</Link>
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3 text-xs text-muted-foreground">
              <a
                href="https://github.com/AdamGabriel1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Github className="size-3.5" /> GitHub
              </a>
              <span className="text-border">·</span>
              <a
                href="https://www.linkedin.com/in/adam-gabriel-b9479b2a6/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Linkedin className="size-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section
        className="border-b border-border/60 bg-card/30"
        aria-label="Indicadores"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <KpiGrid
            items={[
              {
                label: "Projetos práticos",
                value: String(KPI.projects),
                hint: "Backend, Frontend, IA, Segurança & mais",
              },
              {
                label: "Certificações DIO",
                value: `${KPI.certifications}+`,
                hint: "Concluídas entre 2023 e 2026",
              },
              {
                label: "Linhas de código",
                value: `${formatLOC(KPI.loc)}+`,
                hint: "Soma aproximada em produção",
              },
              {
                label: "Trilhas temáticas",
                value: String(KPI.trails),
                hint: "Cobertura multi-stack",
              },
            ]}
          />
        </div>
      </section>

      {/* TRILHAS */}
      <section
        className="border-b border-border/60"
        aria-labelledby="trilhas-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="11 trilhas temáticas"
              title="Trilhas que contam a história"
              description="Cada trilha agrupa projetos correlatos — do primeiro endpoint REST ao deploy de modelos de IA em produção."
            />
            <Button asChild variant="ghost" size="sm" className="self-start">
              <Link href="/trilhas">
                Ver todas
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {trails.map((t) => (
              <TrailCard key={t.slug} trail={t} />
            ))}
          </div>
        </div>
      </section>

      {/* DESTAQUES */}
      <section
        className="border-b border-border/60 bg-card/30"
        aria-labelledby="destaques-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Projetos em destaque"
              title="Top 6 por prioridade & LOC"
              description="Seleção dos projetos com maior prioridade de portfólio e maior volume de código útil — prontos para mostrar."
            />
            <Button asChild variant="ghost" size="sm" className="self-start">
              <Link href="/projetos">
                Ver todos
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* STACK & SKILLS */}
      <section
        className="border-b border-border/60"
        aria-labelledby="stack-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Stack & skills"
                title="Tecnologias dominantes"
                description="Visão consolidada das stacks trabalhadas nos 47 projetos, classificadas por nível de domínio."
              />
              <ul className="space-y-2.5" role="list">
                {STACK_WITH_LEVEL.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center justify-between rounded-lg border border-border/60 bg-card/40 px-4 py-2.5"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      {s.name === "TypeScript" || s.name === "Node.js" ? (
                        <Terminal className="size-4 text-primary" />
                      ) : s.name === "Segurança Ofensiva" ? (
                        <ShieldCheck className="size-4 text-primary" />
                      ) : (
                        <Cpu className="size-4 text-primary" />
                      )}
                      {s.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${LEVEL_COLOR[s.level]}`}
                    >
                      {s.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <SectionHeading
                eyebrow="Skills demonstradas"
                title="Frequência de skills"
                description="Skills extraídas dos READMEs e features dos projetos. O número representa em quantos projetos a skill aparece."
              />
              <div className="flex flex-wrap gap-2 rounded-xl border border-border/60 bg-card/30 p-5">
                {skills.map(({ skill, count }) => (
                  <SkillBadge key={skill} skill={skill} count={count} />
                ))}
              </div>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm text-foreground text-pretty">
                  <span className="font-semibold">Nota:</span> o inventário
                  completo de skills, com mapeamento por projeto, está
                  disponível na página{" "}
                  <Link
                    href="/projetos"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Projetos
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="cta-heading"
        className="border-b border-border/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent p-8 sm:p-12 md:p-16 text-center">
            <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
            <div className="relative">
              <h2
                id="cta-heading"
                className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl"
              >
                Vamos construir algo juntos?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground text-pretty sm:text-lg">
                Disponível para oportunidades fullstack, projetos de IA
                aplicada, segurança ofensiva e arquitetura de sistemas.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-11 px-6">
                  <Link href="/contato">
                    Entrar em contato
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-6"
                >
                  <Link href="/sobre">Conhecer minha trajetória</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
