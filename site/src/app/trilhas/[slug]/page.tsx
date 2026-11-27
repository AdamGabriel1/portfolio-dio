import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FolderKanban, Layers } from "lucide-react";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectCard } from "@/components/portfolio/project-card";
import { PageHeader } from "@/components/portfolio/page-header";
import {
  trails,
  trailBySlug,
  trailSlugs,
  projectsForTrail,
  type Trail,
} from "@/data/trails";
import { formatLOC } from "@/lib/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return trailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trail = trailBySlug(slug);
  if (!trail) return { title: "Trilha não encontrada" };
  return {
    title: `Trilha: ${trail.name}`,
    description: trail.description,
    openGraph: {
      title: `${trail.name} · Trilha · Portfólio DIO`,
      description: trail.description,
      type: "article",
    },
  };
}

type LucideIcon = React.ComponentType<{ className?: string; strokeWidth?: number }>;
function getIcon(name: string): LucideIcon {
  const found = (Icons as unknown as Record<string, LucideIcon>)[name];
  return found ?? Icons.FolderKanban;
}

export default async function TrailDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trail: Trail | undefined = trailBySlug(slug);
  if (!trail) notFound();

  const projects = projectsForTrail(trail);
  const totalLoc = projects.reduce((a, p) => a + p.linesOfCode, 0);
  const Icon = getIcon(trail.iconName);

  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="Trilha temática"
        title={trail.name}
        description={trail.description}
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Trilhas", href: "/trilhas" },
          { label: trail.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30 text-primary">
            <Icon className="size-6" strokeWidth={2} />
          </span>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="gap-1 text-sm">
              <FolderKanban className="size-3.5" />
              {projects.length} {projects.length === 1 ? "projeto" : "projetos"}
            </Badge>
            {totalLoc > 0 && (
              <Badge variant="outline" className="gap-1 text-sm">
                <Layers className="size-3.5" />
                {formatLOC(totalLoc)} LOC
              </Badge>
            )}
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
          <CardContent className="p-5 sm:p-6">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
              Tagline da trilha
            </h2>
            <p className="mt-1 text-base font-medium text-foreground text-pretty">
              {trail.tagline}
            </p>
          </CardContent>
        </Card>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Projetos desta trilha
          </h2>
          <span className="text-sm text-muted-foreground">
            {projects.length} no total
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border/60 p-12 text-center text-sm text-muted-foreground">
            Nenhum projeto vinculado a esta trilha ainda.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <Button asChild variant="ghost" size="sm">
            <Link href="/trilhas">
              <ArrowLeft className="size-4" />
              Todas as trilhas
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href="/projetos">
              Ver todos os projetos
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
