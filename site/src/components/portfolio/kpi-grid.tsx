import { cn } from "@/lib/utils";

interface Kpi {
  label: string;
  value: string;
  hint?: string;
}

const ICONS = {
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  trophy:
    "M8 4h8v5a4 4 0 0 1-8 0V4Z M6 4H4a2 2 0 0 0 0 4h2 M18 4h2a2 2 0 0 1 0 4h-2 M9 14h6 M10 18h4",
  code: "m8 6-6 6 6 6 M16 6l6 6-6 6",
  route:
    "M3 19h6l4-14h6 M14 5h6 M3 5h4l4 14h6",
} as const;

type IconKey = keyof typeof ICONS;

function KpiIcon({ name }: { name: IconKey }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export function KpiGrid({
  items,
  className,
}: {
  items: Kpi[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",
        className,
      )}
      role="list"
    >
      {items.map((kpi, i) => {
        const iconKey = (["folder", "trophy", "code", "route"] as IconKey[])[i % 4];
        return (
          <div
            key={kpi.label}
            role="listitem"
            className="group relative overflow-hidden rounded-xl border border-border/60 bg-card/50 p-4 sm:p-5 transition-colors hover:border-primary/40"
          >
            <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex items-center gap-2 text-primary">
              <KpiIcon name={iconKey} />
            </div>
            <div className="mt-3 space-y-0.5">
              <div className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {kpi.value}
              </div>
              <div className="text-xs font-medium text-foreground sm:text-sm">
                {kpi.label}
              </div>
              {kpi.hint && (
                <div className="text-[11px] text-muted-foreground">{kpi.hint}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
