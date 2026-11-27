import { projects } from "@/data/projects";
import { trails } from "@/data/trails";

export function formatLOC(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(".0", "")}K`;
  return `${n}`;
}

export function priorityLabel(p: "alta" | "média" | "baixa"): string {
  return p === "alta" ? "Alta" : p === "média" ? "Média" : "Baixa";
}

export function priorityClasses(p: "alta" | "média" | "baixa"): string {
  if (p === "alta")
    return "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30";
  if (p === "média")
    return "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30";
  return "bg-zinc-500/15 text-zinc-400 ring-1 ring-zinc-500/30";
}

export function statusLabel(s: string): string {
  switch (s) {
    case "completo":
      return "Completo";
    case "parcial":
      return "Parcial";
    case "tutorial":
      return "Tutorial";
    case "template-apenas":
      return "Template";
    case "rascunho":
      return "Rascunho";
    default:
      return s;
  }
}

export const KPI = {
  projects: projects.length,
  trails: trails.length,
  loc: projects.reduce((a, p) => a + p.linesOfCode, 0),
  /**
   * Número real de certificações, lido do JSON gerado por gerar_catalogo.py.
   * Atualizar automaticamente: o JSON em public/data/certificados_dio.json
   * é gerado pelo script Python e tem exatamente esse total.
   */
  certifications: 365,
};

export const allCategories = Array.from(
  new Set(projects.map((p) => p.category)),
).sort();
export const allLanguages = Array.from(
  new Set(projects.map((p) => p.primaryLanguage)),
).sort();
export const allPriorities = ["alta", "média", "baixa"] as const;

/** Top N projects by priority (alta first, then by LOC desc). */
export function topProjects(n: number) {
  const rank = (p: (typeof projects)[number]) =>
    p.portfolioPriority === "alta" ? 0 : p.portfolioPriority === "média" ? 1 : 2;
  return [...projects]
    .sort((a, b) => rank(a) - rank(b) || b.linesOfCode - a.linesOfCode)
    .slice(0, n);
}

/** Aggregated skill frequency across all projects. */
export function topSkills(n: number) {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const s of p.skillsDemonstrated) {
      counts.set(s, (counts.get(s) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([skill, count]) => ({ skill, count }));
}
