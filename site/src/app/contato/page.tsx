import type { Metadata } from "next";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/portfolio/page-header";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/portfolio/contact-form";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Formulário de contato e links sociais (GitHub, LinkedIn, e-mail) para oportunidades fullstack, IA aplicada, segurança e arquitetura de sistemas.",
  openGraph: {
    title: "Contato · Portfólio DIO",
    description:
      "Entre em contato para oportunidades, projetos ou colaborações técnicas.",
  },
};

const SOCIAL_LINKS = [
  {
    href: "https://github.com/AdamGabriel1",
    label: "GitHub",
    handle: "@AdamGabriel1",
    description: "47 projetos públicos da DIO, organizados por trilha.",
    icon: Github,
  },
  {
    href: "https://www.linkedin.com/in/adam-gabriel-b9479b2a6/",
    label: "LinkedIn",
    handle: "/in/adam-gabriel-b9479b2a6",
    description: "Histórico profissional, certificações e recomendações.",
    icon: Linkedin,
  },
  {
    href: "mailto:adamgabriel289@gmail.com",
    label: "E-mail",
    handle: "adamgabriel289@gmail.com",
    description: "Melhor para mensagens detalhadas ou propostas formais.",
    icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <div className="flex-1">
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar"
        description="Interessado em trabalhar juntos? Preencha o formulário ou use um dos canais diretos abaixo. Resposta em até 48 horas úteis."
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Contato" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Formulário"
              title="Envie uma mensagem"
              description="Preencha os campos abaixo. Esta é uma demonstração de UI — nenhum dado é enviado para um servidor real."
            />
            <ContactForm />
          </div>

          <aside className="space-y-4">
            <SectionHeading
              eyebrow="Canais diretos"
              title="Prefere outro canal?"
            />
            <div className="space-y-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-primary/40 hover:bg-card/60"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30 text-primary">
                    <s.icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-sm font-semibold">
                        {s.label}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {s.handle}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground text-pretty">
                      {s.description}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-primary">
                  <MessageSquare className="size-4" />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Sobre oportunidades
                  </h3>
                </div>
                <p className="mt-2 text-sm text-foreground/90 text-pretty">
                  Estou aberto a vagas fullstack, projetos de IA aplicada,
                  auditoria de segurança e arquitetura de sistemas. Tenho
                  preferência por times que valorizam código revisado, testes
                  automatizados e documentação viva.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
