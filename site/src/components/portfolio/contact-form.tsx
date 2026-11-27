"use client";

import * as React from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export function ContactForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSubmitting(true);
    // Simulated submit (UI only — no real backend).
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setDone(true);
    toast({
      title: "Mensagem registrada",
      description: "Esta é uma demonstração de UI — nenhum e-mail foi enviado.",
    });
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setDone(false), 5000);
  };

  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              name="name"
              placeholder="Seu nome completo"
              autoComplete="name"
              required
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="voce@exemplo.com"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">Mensagem</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Conte um pouco sobre o projeto ou oportunidade..."
              required
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm((s) => ({ ...s, message: e.target.value }))
              }
            />
          </div>

          <Button
            type="submit"
            className="w-full sm:w-auto"
            disabled={submitting || done}
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Enviando...
              </>
            ) : done ? (
              <>
                <CheckCircle2 className="size-4" />
                Mensagem registrada
              </>
            ) : (
              <>
                <Send className="size-4" />
                Enviar mensagem
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground">
            Esta é uma demonstração de UI — o formulário não envia e-mails de
            verdade. Para contato real, use os links ao lado.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
