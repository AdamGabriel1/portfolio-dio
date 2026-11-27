import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import * as Icons from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Trail } from "@/data/trails";

type LucideIcon = React.ComponentType<{ className?: string; strokeWidth?: number }>;

function getIcon(name: string): LucideIcon {
  const found = (Icons as unknown as Record<string, LucideIcon>)[name];
  return found ?? Icons.FolderKanban;
}

export function TrailCard({
  trail,
  projectCount,
  className,
}: {
  trail: Trail;
  projectCount?: number;
  className?: string;
}) {
  const Icon = getIcon(trail.iconName);
  const count = projectCount ?? trail.projectNames.length;

  return (
    <Link
      href={`/trilhas/${trail.slug}`}
      className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
      aria-label={`Ver trilha ${trail.name}`}
    >
      <Card
        className={cn(
          "relative h-full overflow-hidden bg-gradient-to-br transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/5 group-hover:-translate-y-0.5",
          trail.accent,
          className,
        )}
      >
        <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/5 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <CardContent className="flex flex-col gap-3 p-5 pt-5">
          <div className="flex items-start justify-between">
            <span className="flex size-10 items-center justify-center rounded-lg bg-background/60 ring-1 ring-border/60 text-primary backdrop-blur">
              <Icon className="size-5" strokeWidth={2} />
            </span>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors group-hover:text-primary">
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="font-display text-base font-semibold leading-tight tracking-tight">
              {trail.name}
            </h3>
            <p className="text-xs text-muted-foreground text-pretty">
              {trail.tagline}
            </p>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-2">
            <Badge
              variant="outline"
              className="gap-1 border-border/60 text-[11px]"
            >
              <FolderKanban className="size-3" />
              {count} {count === 1 ? "projeto" : "projetos"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
