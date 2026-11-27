import type { Metadata } from "next";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Briefcase,
  Code2,
  ShieldCheck,
  Cpu,
  Database,
  Cloud,
} from "lucide-react";
import { PageHeader } from "@/components/portfolio/page-header";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Bio profissional, skills com nível de domínio e timeline de aprendizado DIO (2023-2026) de um fullstack engineer focado em Node.js, TypeScript, Java, Neo4j, Segurança e IA Aplicada.",
  openGraph: {
    title: "Sobre · Portfólio DIO",
    description:
      "Trajetória, skills e timeline de aprendizado — 365+ certificações DIO entre 2023 e 2026.",
  },
};

const SKILL_GROUPS = [
  {
    title: "Linguagens & Frameworks",
    icon: Code2,
    skills: [
      { name: "TypeScript", level: "Avançado" },
      { name: "Node.js / Express", level: "Avançado" },
      { name: "Java / Spring Boot", level: "Intermediário" },
      { name: "Python", level: "Intermediário" },
      { name: "C# / .NET", level: "Intermediário" },
      { name: "React", level: "Intermediário" },
      { name: "Angular", level: "Intermediário" },
      { name: "Solidity", level: "Básico" },
    ],
  },
  {
    title: "Dados & Grafos",
    icon: Database,
    skills: [
      { name: "SQL (Postgres/MySQL)", level: "Intermediário" },
      { name: "Prisma ORM", level: "Avançado" },
      { name: "Entity Framework Core", level: "Intermediário" },
      { name: "Neo4j / Cypher", level: "Intermediário" },
      { name: "Cosmos DB", level: "Básico" },
    ],
  },
  {
    title: "IA & Cloud",
    icon: Cloud,
    skills: [
      { name: "OpenAI API / GPT-4", level: "Intermediário" },
      { name: "Azure AI / ML", level: "Intermediário" },
      { name: "Prompt Engineering", level: "Avançado" },
      { name: "Docker", level: "Intermediário" },
      { name: "Terraform / IaC", level: "Básico" },
      { name: "GitHub Actions / CI", level: "Básico" },
    ],
  },
  {
    title: "Segurança & Outros",
    icon: ShieldCheck,
    skills: [
      { name: "Segurança ofensiva", level: "Intermediário" },
      { name: "Análise de phishing", level: "Intermediário" },
      { name: "Criptografia simétrica", level: "Intermediário" },
      { name: "Smart contracts / ERC-20", level: "Básico" },
    ],
  },
] as const;

const LEVEL_CLASS: Record<string, string> = {
  Avançado: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  Intermediário: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
  Básico: "bg-zinc-500/15 text-zinc-400 ring-zinc-500/30",
};

const TIMELINE = [
  {
    year: "2023",
    title: "Início na DIO · Fundamentos",
    description:
      "Primeiros bootcamps: lógica de programação, JavaScript essencial, TypeScript, Angular e React. Conclusão dos primeiros desafios .NET (fundamentos, POO, testes unitários).",
    tags: ["JavaScript", "TypeScript", ".NET", "Angular"],
  },
  {
    year: "2024",
    title: "Backend & Fullstack",
    description:
      "Mergulho em backend: APIs REST com Node/Express (F1, Champions League, Podcasts, Shopee), Spring Boot (Santander Dev Week, Board, Barber Shop) e o clone fullstack Node + React + OpenAI.",
    tags: ["Node.js", "Spring Boot", "OpenAI", "Fullstack"],
  },
  {
    year: "2025",
    title: "IA, Segurança & Grafos",
    description:
      "Trilha de IA Aplicada (copiloto com AST + LLM, Azure ML), Segurança Ofensiva (malware simulator, bruteforce, phishing) e modelagem de grafos com Neo4j (música, redes sociais, streaming).",
    tags: ["IA Aplicada", "Segurança", "Neo4j", "Cypher"],
  },
  {
    year: "2026",
    title: "Consolidação & Portfólio",
    description:
      "Consolidação do portfólio com 47 projetos organizados em 11 trilhas temáticas, 365+ certificações concluídas e foco em arquitetura de sistemas, code review automatizado e devops.",
    tags: ["Arquitetura", "DevOps", "Portfolio", "Code Review"],
  },
];

export default function AboutPage() {
  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="Sobre"
        title="Engenheiro fullstack com foco em produto, segurança e IA"
        description="Mais de três anos de prática intensiva na DIO — 47 projetos entregues, 365+ certificações, 11 trilhas temáticas. Aqui está quem sou, o que sei construir e como aprendi."
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Sobre" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Bio */}
        <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <SectionHeading
              eyebrow="Bio profissional"
              title="Construindo software que resolve problemas reais"
            />
            <div className="space-y-4 text-base text-muted-foreground text-pretty">
              <p>
                Sou <strong className="text-foreground">Adam Gabriel</strong>, engenheiro
                fullstack com vivência prática em stacks muito diversas — do Node.js/TypeScript
                ao Java/Spring, do C#/.NET ao Solidity, com passagem sólida por IA aplicada,
                segurança ofensiva e modelagem de grafos com Neo4j. O que me move é transformar
                requisitos em sistemas entregues, mantendo código limpo, testável e documentado.
              </p>
              <p>
                Nos últimos três anos completei mais de 365 certificações na
                Digital Innovation One e construí 47 projetos práticos cobrindo
                11 trilhas: APIs REST, sistemas Java enterprise, SPAs em
                Angular/React, fullstack com IA, pipelines de ML, modelos de
                grafos, simulações de malware e IaC com Terraform.
              </p>
              <p>
                Tenho interesse especial em arquitetura de sistemas,
                code review automatizado com LLMs, segurança aplicada e
                bancos de dados orientados a grafos para casos de recomendação
                e detecção de comunidades.
              </p>
            </div>
          </div>

          <aside className="space-y-4">
            <Card>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Briefcase className="size-4" />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Disponibilidade
                  </h3>
                </div>
                <p className="text-sm text-foreground">
                  Aberto a oportunidades fullstack, projetos de IA aplicada e
                  arquitetura de sistemas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="size-4" />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Formação contínua
                  </h3>
                </div>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>365+ certificações DIO</li>
                  <li>11 trilhas temáticas concluídas</li>
                  <li>47 projetos práticos entregues</li>
                </ul>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-2">
              <Button asChild variant="outline">
                <a
                  href="https://github.com/AdamGabriel1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href="https://www.linkedin.com/in/adam-gabriel-b9479b2a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="size-4" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="mailto:adamgabriel289@gmail.com">
                  <Mail className="size-4" />
                  E-mail
                </a>
              </Button>
            </div>
          </aside>
        </section>

        {/* Skills */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Skills com nível"
            title="Stack consolidada, classificada por domínio"
            description="Níveis auto-avaliados com base em projetos entregues — Avançado, Intermediário ou Básico."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <Card key={group.title}>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2">
                      <Icon className="size-4 text-primary" />
                      <h3 className="font-display text-base font-semibold">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {group.skills.map((s) => (
                        <li
                          key={s.name}
                          className="flex items-center justify-between gap-2 border-b border-border/40 pb-2 last:border-0 last:pb-0"
                        >
                          <span className="text-sm font-medium">{s.name}</span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${LEVEL_CLASS[s.level]}`}
                          >
                            {s.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Timeline */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Timeline DIO 2023 — 2026"
            title="Como aprendi"
            description="Cronologia resumida da trajetória de aprendizado na DIO, do primeiro bootcamp ao portfólio consolidado."
          />
          <ol className="mt-8 relative space-y-8 border-l border-border/60 pl-6">
            {TIMELINE.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[31px] flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background">
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <span className="font-mono text-sm text-primary">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground text-pretty">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="text-[11px] font-medium text-muted-foreground"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mt-16">
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent p-6 sm:p-8 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Quer ver isso em ação?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground text-pretty sm:text-base">
              Explore os 47 projetos práticos ou entre em contato para
              conversarmos.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Button asChild>
                <Link href="/projetos">Ver projetos</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contato">Entrar em contato</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
