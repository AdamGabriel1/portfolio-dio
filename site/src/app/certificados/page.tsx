import type { Metadata } from "next";
import { Award, BookOpen, Layers } from "lucide-react";
import { PageHeader } from "@/components/portfolio/page-header";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { KpiGrid } from "@/components/portfolio/kpi-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CertificadosExplorer } from "@/components/portfolio/certificados-explorer";
// Importa a função server-only separadamente
import { fetchCertificados } from "@/lib/certificados.server";
// Importa as funções puras (sem 'fs')
import { calcularStats, extrairAno } from "@/lib/certificados";

export const metadata: Metadata = {
  title: "Certificados DIO",
  description:
    "365 certificações concluídas na Digital Innovation One entre 2023 e 2026, com busca por título, filtro por ano, área e tipo.",
  openGraph: {
    title: "365 certificados DIO · Portfólio Adam Gabriel",
    description:
      "Catálogo completo de 365 certificações — Backend, Frontend, IA, Segurança, DevOps, Grafos, Blockchain e Prompt Engineering.",
  },
};

const CAT_ICON: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "IA / LLMs": BookOpen,
  Cloud: Layers,
  "DevOps / IaC": Layers,
  Segurança: Award,
};

export default async function CertificatesPage() {
  const certificados = await fetchCertificados();
  const stats = calcularStats(certificados);

  const anos = Object.keys(stats.porAno).sort(
    (a, b) => Number(b) - Number(a),
  );
  const categorias = Object.keys(stats.porCategoria).sort(
    (a, b) => stats.porCategoria[b] - stats.porCategoria[a],
  );
  const topCats = categorias.slice(0, 8);

  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="Volume de aprendizado"
        title={`${stats.total} certificados DIO`}
        description="Certificações reais, geradas automaticamente a partir dos PDFs da DIO. Busque por título, filtre por ano ou área."
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Certificados" },
        ]}
      >
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Award className="size-5 text-primary" />
          <span>
            Acumuladas entre{" "}
            <span className="font-semibold text-foreground">
              {anos[anos.length - 1]}
            </span>{" "}
            e{" "}
            <span className="font-semibold text-foreground">{anos[0]}</span>
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-16">
        {/* KPIs */}
        <KpiGrid
          items={[
            { label: "Certificações totais", value: `${stats.total}` },
            { label: "Carga horária total", value: `${stats.cargaHorariaTotal}h` },
            { label: "Áreas cobertas", value: `${categorias.length}` },
            { label: "Anos de dedicação", value: `${anos.length}` },
          ]}
        />

        {/* Distribuição por ano */}
        <section>
          <SectionHeading
            eyebrow="Distribuição temporal"
            title="Por ano"
            description="Quantidade de certificações concluídas em cada ano."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {anos.map((ano) => (
              <Card key={ano}>
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs text-muted-foreground">Ano</p>
                    <p className="font-display text-2xl font-bold">{ano}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary/10 px-3 py-1 text-base font-semibold text-primary"
                  >
                    {stats.porAno[ano]}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Top categorias */}
        <section>
          <SectionHeading
            eyebrow="Áreas de conhecimento"
            title="Distribuição por área"
            description="Categorias extraídas automaticamente dos títulos dos certificados."
          />
          <ul
            className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
            role="list"
          >
            {topCats.map((cat) => {
              const Icon = CAT_ICON[cat] ?? BookOpen;
              return (
                <li
                  key={cat}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-card/40 px-4 py-3"
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <Icon className="size-4 text-muted-foreground" />
                    {cat}
                  </span>
                  <span className="font-mono text-sm font-semibold text-primary">
                    {stats.porCategoria[cat]}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Catálogo com busca — passa os dados como prop ao Client Component */}
        <section>
          <SectionHeading
            eyebrow="Catálogo completo"
            title="Todos os certificados"
            description="Lista completa e pesquisável. Use os filtros para encontrar por título, ano ou área."
          />
          <div className="mt-6">
            <CertificadosExplorer
              certificados={certificados}
              categorias={categorias}
              anos={anos}
            />
          </div>
        </section>

        {/* Rodapé */}
        <section>
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent p-6 sm:p-8 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Certificações validam prática, não substituem
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground text-pretty sm:text-base">
              Cada certificado foi acompanhado por código entregue em repositório
              público. O verdadeiro portfólio são os{" "}
              <span className="font-semibold text-foreground">47 projetos</span>{" "}
              que constroem este site — organizados em 11 trilhas temáticas.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
