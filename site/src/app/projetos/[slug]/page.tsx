import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  FlaskConical,
  Container,
  GitBranch,
  Github,
  ExternalLink,
  Layers,
  Code2,
  Wrench,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import {
  projects,
  projectBySlug,
  projectSlugs,
  type ProjectPriority,
} from "@/data/projects";
import {
  formatLOC,
  priorityClasses,
  priorityLabel,
  statusLabel,
} from "@/lib/portfolio";
import { PageHeader } from "@/components/portfolio/page-header";
import { SkillBadge } from "@/components/portfolio/skill-badge";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Projeto não encontrado" };
  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} · Portfólio DIO`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;
  const priority = project.portfolioPriority as ProjectPriority;

  return (
    <div className="flex-1">
      <PageHeader
        eyebrow={project.category}
        title={project.name}
        description={project.description}
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Projetos", href: "/projetos" },
          { label: project.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-sm">
            {project.category}
          </Badge>
          <Badge variant="outline" className="font-mono text-sm">
            {project.primaryLanguage}
          </Badge>
          {project.linesOfCode > 0 && (
            <Badge variant="outline" className="gap-1 text-sm">
              <Code2 className="size-3.5" />
              {formatLOC(project.linesOfCode)} LOC
            </Badge>
          )}
          <Badge
            className={`text-sm ${priorityClasses(priority)}`}
            variant="outline"
          >
            Prioridade {priorityLabel(priority)}
          </Badge>
          <Badge variant="outline" className="text-sm">
            {statusLabel(project.status)}
          </Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-10">
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-base font-semibold">
                    Pronto para explorar o código?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Repositório completo disponível no GitHub.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="size-4" />
                      Ver no GitHub
                    </a>
                  </Button>
                  {project.demoUrl ? (
                    <Button asChild variant="outline">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="size-4" />
                        Ver demo
                      </a>
                    </Button>
                  ) : (
                    <Button variant="outline" disabled>
                      <ExternalLink className="size-4" />
                      Demo indisponível
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {project.features.length > 0 && (
              <section aria-labelledby="features-heading">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-5 text-primary" />
                  <h2
                    id="features-heading"
                    className="font-display text-xl font-semibold tracking-tight"
                  >
                    Features
                  </h2>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-card/40 p-3 text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.highlights.length > 0 && (
              <section aria-labelledby="highlights-heading">
                <div className="flex items-center gap-2">
                  <Layers className="size-5 text-primary" />
                  <h2
                    id="highlights-heading"
                    className="font-display text-xl font-semibold tracking-tight"
                  >
                    Highlights técnicos
                  </h2>
                </div>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.improvements.length > 0 && (
              <section aria-labelledby="improvements-heading">
                <div className="flex items-center gap-2">
                  <Lightbulb className="size-5 text-primary" />
                  <h2
                    id="improvements-heading"
                    className="font-display text-xl font-semibold tracking-tight"
                  >
                    Melhorias sugeridas
                  </h2>
                </div>
                <ul className="mt-4 space-y-2">
                  {project.improvements.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-card/40 p-3 text-sm text-foreground/90"
                    >
                      <Wrench className="mt-0.5 size-4 shrink-0 text-amber-400" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2">
                  <Layers className="size-4 text-primary" />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Stack
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Badge
                      key={s}
                      variant="outline"
                      className="text-[11px] font-medium"
                    >
                      {s}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {project.skillsDemonstrated.length > 0 && (
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-primary" />
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Skills demonstradas
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.skillsDemonstrated.map((s) => (
                      <SkillBadge key={s} skill={s} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent className="p-5">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Atributos técnicos
                </h3>
                <Table className="mt-3">
                  <TableBody>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        Status
                      </TableCell>
                      <TableCell className="p-2 text-right font-medium">
                        {statusLabel(project.status)}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        Linguagem
                      </TableCell>
                      <TableCell className="p-2 text-right font-mono text-sm">
                        {project.primaryLanguage}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        Linhas (aprox.)
                      </TableCell>
                      <TableCell className="p-2 text-right font-mono text-sm">
                        {project.linesOfCode > 0
                          ? project.linesOfCode.toLocaleString("pt-BR")
                          : "—"}
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        Testes
                      </TableCell>
                      <TableCell className="p-2 text-right">
                        <AttributePill ok={project.hasTests} />
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        Docker
                      </TableCell>
                      <TableCell className="p-2 text-right">
                        <AttributePill ok={project.hasDocker} />
                      </TableCell>
                    </TableRow>
                    <TableRow className="border-border/40">
                      <TableCell className="p-2 text-muted-foreground">
                        CI
                      </TableCell>
                      <TableCell className="p-2 text-right">
                        <AttributePill ok={project.hasCi} />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <ExtraIcon icon={FlaskConical} ok={project.hasTests} label="Testes" color="emerald" />
                  <ExtraIcon icon={Container} ok={project.hasDocker} label="Docker" color="sky" />
                  <ExtraIcon icon={GitBranch} ok={project.hasCi} label="CI" color="amber" />
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        <Separator className="my-10" />

        <nav
          aria-label="Navegação entre projetos"
          className="grid gap-4 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={`/projetos/${prev.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-primary/40"
            >
              <ArrowLeft className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                  Anterior
                </span>
                <span className="block truncate font-medium text-foreground">
                  {prev.name}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projetos/${next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-xl border border-border/60 bg-card/40 p-4 text-right transition-colors hover:border-primary/40"
            >
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                  Próximo
                </span>
                <span className="block truncate font-medium text-foreground">
                  {next.name}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="mt-8 flex justify-center">
          <Button asChild variant="ghost" size="sm">
            <Link href="/projetos">
              <ArrowLeft className="size-4" />
              Voltar para todos os projetos
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function AttributePill({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
      <CheckCircle2 className="size-3.5" /> Sim
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <span className="size-1.5 rounded-full bg-muted-foreground/40" /> Não
    </span>
  );
}

function ExtraIcon({
  icon: Icon,
  ok,
  label,
  color,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  ok: boolean;
  label: string;
  color: "emerald" | "sky" | "amber";
}) {
  const colorClass = ok
    ? color === "emerald"
      ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
      : color === "sky"
        ? "text-sky-400 border-sky-500/30 bg-sky-500/10"
        : "text-amber-400 border-amber-500/30 bg-amber-500/10"
    : "text-muted-foreground/40 border-border/60 bg-transparent";
  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-md border px-2 py-2 ${colorClass}`}
    >
      <Icon className="size-4" strokeWidth={2} />
      <span className="text-[10px] font-medium">{label}</span>
    </div>
  );
}
