import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SkillBadge({
  skill,
  count,
  className,
}: {
  skill: string;
  count?: number;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-border/60 bg-card/50 px-2.5 py-1 text-xs font-medium text-foreground",
        className,
      )}
    >
      <span>{skill}</span>
      {count !== undefined && (
        <span className="ml-1 rounded bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">
          {count}
        </span>
      )}
    </Badge>
  );
}
