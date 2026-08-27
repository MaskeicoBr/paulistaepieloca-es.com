import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { PHONE_1_LABEL, PHONE_2_LABEL, WHATSAPP_1, WHATSAPP_2, waLink } from "./data";

const DEFAULT_MSG = "Olá! Gostaria de um orçamento com a Paulista EPI & Equipamentos.";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-60 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-card)]">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Fale com a gente
          </p>
          <a
            href={waLink(DEFAULT_MSG, WHATSAPP_1)}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg px-2 py-2 text-sm font-semibold text-foreground hover:bg-surface-2"
          >
            WhatsApp {PHONE_1_LABEL}
          </a>
          <a
            href={waLink(DEFAULT_MSG, WHATSAPP_2)}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg px-2 py-2 text-sm font-semibold text-foreground hover:bg-surface-2"
          >
            WhatsApp {PHONE_2_LABEL}
          </a>
        </div>
      )}
      <button
        type="button"
        aria-label={open ? "Fechar opções de WhatsApp" : "Abrir opções de WhatsApp"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-accent)] transition-transform hover:scale-105"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
