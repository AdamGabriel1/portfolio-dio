"use client";

import * as React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project, ProjectPriority } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/project-card";

const PRIORITY_LABEL: Record<string, string> = {
  alta: "Alta prioridade",
  média: "Média prioridade",
  baixa: "Baixa prioridade",
};

export function ProjectsExplorer({
  projects,
  categories,
  languages,
}: {
  projects: Project[];
  categories: string[];
  languages: string[];
}) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [language, setLanguage] = React.useState("all");
  const [priority, setPriority] = React.useState("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (language !== "all" && p.primaryLanguage !== language) return false;
      if (priority !== "all" && p.portfolioPriority !== priority) return false;
      if (q) {
        const blob = `${p.name} ${p.description} ${p.stack.join(" ")} ${p.skillsDemonstrated.join(" ")}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [projects, query, category, language, priority]);

  const hasFilters =
    query !== "" || category !== "all" || language !== "all" || priority !== "all";

  const clearAll = () => {
    setQuery("");
    setCategory("all");
    setLanguage("all");
    setPriority("all");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border/60 bg-card/40 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome, tecnologia ou skill..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 pl-9"
              aria-label="Buscar projetos"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-10 w-full lg:w-[170px]" aria-label="Filtrar por categoria">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas categorias</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="h-10 w-full lg:w-[150px]" aria-label="Filtrar por linguagem">
                <SelectValue placeholder="Linguagem" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas linguagens</SelectItem>
                {languages.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="h-10 w-full lg:w-[150px]" aria-label="Filtrar por prioridade">
                <SelectValue placeholder="Prioridade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toda prioridade</SelectItem>
                {(["alta", "média", "baixa"] as ProjectPriority[]).map((p) => (
                  <SelectItem key={p} value={p}>
                    {PRIORITY_LABEL[p]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal className="size-3.5" />
            <span>
              <span className="font-medium text-foreground">{filtered.length}</span> de {projects.length} projetos
            </span>
          </span>
          {hasFilters && (
            <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={clearAll}>
              <X className="size-3" />
              Limpar filtros
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/60 p-12 text-center">
          <p className="text-sm text-muted-foreground">
            Nenhum projeto encontrado com os filtros atuais.
          </p>
          {hasFilters && (
            <Button variant="outline" size="sm" className="mt-3" onClick={clearAll}>
              Limpar filtros
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
