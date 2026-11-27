import type { Metadata } from "next";
import { PageHeader } from "@/components/portfolio/page-header";
import { TrailCard } from "@/components/portfolio/trail-card";
import { trails } from "@/data/trails";

export const metadata: Metadata = {
  title: "Trilhas temáticas",
  description:
    "11 trilhas que organizam os 47 projetos da DIO por tema: Backend APIs, Java, Frontend, Fullstack IA, IA/ML, Grafos, Segurança, DevOps, Blockchain, Prompt Engineering e .NET.",
  openGraph: {
    title: "Trilhas temáticas · Portfólio DIO",
    description:
      "11 trilhas que organizam os 47 projetos por tema — do primeiro REST endpoint a smart contracts.",
  },
};

export default function TrailsPage() {
  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="11 trilhas temáticas"
        title="Aprender por trilhas"
        description="Em vez de listar projetos soltos, organizei tudo em 11 trilhas narrativas. Cada uma tem contexto técnico, stack predominante e os projetos que a compõem."
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Trilhas" },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trails.map((t) => (
            <TrailCard key={t.slug} trail={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
