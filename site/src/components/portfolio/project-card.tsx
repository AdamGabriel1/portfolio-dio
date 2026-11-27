import Link from "next/link";
import {
  ArrowUpRight,
  FlaskConical,
  Container,
  GitBranch,
  Code2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  formatLOC,
  priorityClasses,
  priorityLabel,
} from "@/lib/portfolio";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
      aria-label={`Ver detalhes de ${project.name}`}
    >
      <Card
        className={cn(
          "relative h-full overflow-hidden transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/5 group-hover:-translate-y-0.5",
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        <CardContent className="flex flex-col gap-4 p-5 pt-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <Badge
                variant="outline"
                className={cn(
                  "border-0 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                  priorityClasses(project.portfolioPriority),
                )}
              >
                {priorityLabel(project.portfolioPriority)}
              </Badge>
              <h3 className="font-display text-base font-semibold leading-tight tracking-tight text-foreground">
                {project.name}
              </h3>
            </div>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <p className="line-clamp-2 text-sm text-muted-foreground text-pretty">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary" className="text-[11px] font-medium">
              {project.category}
            </Badge>
            <Badge variant="outline" className="text-[11px] font-mono">
              {project.primaryLanguage}
            </Badge>
            {project.stack.slice(0, 1).map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="text-[11px] text-muted-foreground"
              >
                {s}
              </Badge>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Code2 className="size-3.5" />
              <span className="font-mono">
                {project.linesOfCode > 0
                  ? `${formatLOC(project.linesOfCode)} LOC`
                  : "—"}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {project.hasTests && (
                <span
                  className="flex items-center gap-0.5 text-emerald-400"
                  title="Possui testes"
                >
                  <FlaskConical className="size-3.5" />
                </span>
              )}
              {project.hasDocker && (
                <span
                  className="flex items-center gap-0.5 text-sky-400"
                  title="Possui Docker"
                >
                  <Container className="size-3.5" />
                </span>
              )}
              {project.hasCi && (
                <span
                  className="flex items-center gap-0.5 text-amber-400"
                  title="Possui CI"
                >
                  <GitBranch className="size-3.5" />
                </span>
              )}
              {!project.hasTests &&
                !project.hasDocker &&
                !project.hasCi && (
                  <span className="text-muted-foreground/50">sem extras</span>
                )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
