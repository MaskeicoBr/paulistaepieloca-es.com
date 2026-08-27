import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CATALOG, waLink } from "./data";

export function ContactForm() {
  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    telefone: "",
    produto: CATALOG[0]?.name ?? "",
    mensagem: "",
  });

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const text = [
      `Olá! Meu nome é ${form.nome || "(não informado)"}.`,
      form.empresa ? `Empresa: ${form.empresa}.` : null,
      form.telefone ? `Telefone: ${form.telefone}.` : null,
      `Interesse: ${form.produto}.`,
      form.mensagem ? `Mensagem: ${form.mensagem}` : null,
    ]
      .filter(Boolean)
      .join(" ");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="nome">Nome</Label>
        <Input
          id="nome"
          required
          value={form.nome}
          onChange={(e) => update("nome")(e.target.value)}
          placeholder="Seu nome"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="empresa">Empresa</Label>
        <Input
          id="empresa"
          value={form.empresa}
          onChange={(e) => update("empresa")(e.target.value)}
          placeholder="Nome da empresa"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="telefone">Telefone</Label>
        <Input
          id="telefone"
          value={form.telefone}
          onChange={(e) => update("telefone")(e.target.value)}
          placeholder="(81) 90000-0000"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="produto">Produto de interesse</Label>
        <select
          id="produto"
          value={form.produto}
          onChange={(e) => update("produto")(e.target.value)}
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {CATALOG.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="mensagem">Mensagem</Label>
        <Textarea
          id="mensagem"
          rows={4}
          value={form.mensagem}
          onChange={(e) => update("mensagem")(e.target.value)}
          placeholder="Quantidade, período de locação, local da obra..."
        />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="cta" size="lg" className="w-full sm:w-auto">
          <Send /> Enviar pelo WhatsApp
        </Button>
      </div>
    </form>
  );
}
