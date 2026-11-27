"use client";

import { useState, useMemo } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Certificado } from "@/types/certificado";
import { extrairAno, categorizarCertificado } from "@/lib/certificados";

interface Props {
  certificados: Certificado[];
  categorias: string[];
  anos: string[];
}

const PAGE_SIZE = 50;

export function CertificadosExplorer({ certificados, categorias, anos }: Props) {
  const [query, setQuery] = useState("");
  const [anoFiltro, setAnoFiltro] = useState("todos");
  const [catFiltro, setCatFiltro] = useState("todas");
  const [tipoFiltro, setTipoFiltro] = useState("todos");
  const [pagina, setPagina] = useState(1);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return certificados.filter((c) => {
      if (q && !c.titulo.toLowerCase().includes(q)) return false;
      if (anoFiltro !== "todos" && extrairAno(c.data_emissao) !== anoFiltro) return false;
      if (catFiltro !== "todas" && categorizarCertificado(c) !== catFiltro) return false;
      if (tipoFiltro !== "todos" && c.tipo !== tipoFiltro) return false;
      return true;
    });
  }, [certificados, query, anoFiltro, catFiltro, tipoFiltro]);

  const paginados = filtered.slice(0, pagina * PAGE_SIZE);
  const temMais = paginados.length < filtered.length;

  function limpar() {
    setQuery("");
    setAnoFiltro("todos");
    setCatFiltro("todas");
    setTipoFiltro("todos");
    setPagina(1);
  }

  const temFiltro = query || anoFiltro !== "todos" || catFiltro !== "todas" || tipoFiltro !== "todos";

  return (
    <div className="space-y-6">
      {/* Barra de filtros */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {/* Busca */}
        <div className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por título…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPagina(1); }}
            className="pl-9 pr-9"
          />
          {query && (
            <button
              onClick={() => { setQuery(""); setPagina(1); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Ano */}
        <Select value={anoFiltro} onValueChange={(v) => { setAnoFiltro(v); setPagina(1); }}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Ano" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os anos</SelectItem>
            {anos.map((a) => (
              <SelectItem key={a} value={a}>{a}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Categoria */}
        <Select value={catFiltro} onValueChange={(v) => { setCatFiltro(v); setPagina(1); }}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas as áreas</SelectItem>
            {categorias.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Tipo */}
        <Select value={tipoFiltro} onValueChange={(v) => { setTipoFiltro(v); setPagina(1); }}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os tipos</SelectItem>
            <SelectItem value="Curso">Curso</SelectItem>
            <SelectItem value="Bootcamp/Formação">Bootcamp / Formação</SelectItem>
          </SelectContent>
        </Select>

        {temFiltro && (
          <Button variant="ghost" size="sm" onClick={limpar} className="gap-1.5 text-muted-foreground">
            <X className="size-3.5" /> Limpar
          </Button>
        )}
      </div>

      {/* Resultado */}
      <p className="text-sm text-muted-foreground">
        {filtered.length === certificados.length
          ? `${certificados.length} certificados`
          : `${filtered.length} de ${certificados.length} certificados`}
      </p>

      {/* Lista */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border/60 bg-card/30 p-10 text-center text-sm text-muted-foreground">
          Nenhum certificado encontrado para os filtros selecionados.
        </div>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {paginados.map((c) => (
            <li
              key={c.arquivo}
              className="group flex flex-col gap-1.5 rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-primary/40 hover:bg-card/60"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-medium leading-snug">
                  {c.titulo}
                </span>
                {c.tipo === "Bootcamp/Formação" && (
                  <Badge
                    variant="outline"
                    className="shrink-0 border-primary/30 bg-primary/10 text-[10px] text-primary"
                  >
                    Formação
                  </Badge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                {c.data_emissao && (
                  <span>{c.data_emissao}</span>
                )}
                {c.carga_horaria > 0 && (
                  <span>{c.carga_horaria}h</span>
                )}
                <span className="rounded bg-muted/50 px-1.5 py-0.5">
                  {categorizarCertificado(c)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Carregar mais */}
      {temMais && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => setPagina((p) => p + 1)}
            className="gap-2"
          >
            <ChevronDown className="size-4" />
            Carregar mais ({filtered.length - paginados.length} restantes)
          </Button>
        </div>
      )}
    </div>
  );
}
