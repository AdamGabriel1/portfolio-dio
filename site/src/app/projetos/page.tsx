import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/page-header";
import { ProjectsExplorer } from "@/components/portfolio/projects-explorer";
import {
  projects,
  type ProjectPriority,
} from "@/data/projects";
import { allCategories, allLanguages, KPI, formatLOC } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Explore os 47 projetos práticos do portfólio DIO filtrando por categoria, linguagem e prioridade. Backend, Frontend, Fullstack, IA, Segurança, DevOps, Grafos e Blockchain.",
  openGraph: {
    title: "Projetos · Portfólio DIO",
    description:
      "47 projetos filtráveis por categoria, linguagem e prioridade.",
  },
};

export default function ProjectsPage() {
  // Cast priority for type-safety in the explorer.
  const typed = projects.map((p) => ({
    ...p,
    portfolioPriority: p.portfolioPriority as ProjectPriority,
  }));

  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="Catálogo completo"
        title="47 projetos práticos"
        description="Filtre por categoria, linguagem ou prioridade. Cada projeto tem página própria com features, highlights, melhorias sugeridas e skills demonstradas."
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Projetos" },
        ]}
      >
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span>
            <span className="font-semibold text-foreground">{KPI.projects}</span> projetos
          </span>
          <span className="text-border">·</span>
          <span>
            <span className="font-semibold text-foreground">{formatLOC(KPI.loc)}</span> linhas de código
          </span>
          <span className="text-border">·</span>
          <span>
            <span className="font-semibold text-foreground">{allCategories.length}</span> categorias
          </span>
          <span className="text-border">·</span>
          <span>
            <span className="font-semibold text-foreground">{allLanguages.length}</span> linguagens
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <ProjectsExplorer
          projects={typed}
          categories={allCategories}
          languages={allLanguages}
        />
      </div>
    </div>
  );
}
