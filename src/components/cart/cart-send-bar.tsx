"use client";

import { useId, useState } from "react";
import { ChevronUp, FileText, Phone } from "lucide-react";
import { contact } from "@/content/company";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";

const methods = [
  { id: "quote", name: "Email quote", hint: "We reply with prices", action: "Request a Quote" },
  { id: "whatsapp", name: "WhatsApp", hint: "Your list is written for you", action: "Open WhatsApp" },
  { id: "call", name: "Talk to us", hint: contact.phone, action: "Call now" },
] as const;

type MethodId = (typeof methods)[number]["id"];

function MethodIcon({ id, className }: { id: MethodId; className?: string }) {
  if (id === "whatsapp") return <WhatsAppIcon className={cn("text-[#25D366]", className)} />;
  const Icon = id === "call" ? Phone : FileText;
  return <Icon className={cn("text-accent", className)} aria-hidden />;
}

/**
 * The phone and tablet checkout bar: how to send on the left, do it on the
 * right. Replaces MobileCtaBar on /cart, in the same place and frame.
 */
export function CartSendBar({
  whatsapp,
  onRequestQuote,
}: {
  whatsapp: string;
  onRequestQuote: () => void;
}) {
  const id = useId();
  const [chosen, setChosen] = useState<MethodId>("quote");
  const [open, setOpen] = useState(false);
  const method = methods.find((m) => m.id === chosen) ?? methods[0];
  const cta =
    "flex h-13 min-w-0 flex-1 items-center justify-center rounded-2xl bg-chilli px-3 text-[15.5px] font-semibold text-cream";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-outline/10 bg-surface pb-[calc(11px+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(0,0,0,0.5)] lg:hidden">
      <fieldset id={id} hidden={!open} className="border-b border-outline/10 px-1.5 py-2">
        <legend className="sr-only">Send your cart using</legend>
        {methods.map((m) => (
          <label
            key={m.id}
            className="flex min-h-14 items-center gap-3 rounded-xl px-3 has-checked:bg-accent/[0.07] has-focus-visible:bg-outline/[0.08]"
          >
            <MethodIcon id={m.id} className="size-5 shrink-0" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[15px] text-heading">{m.name}</span>
              <span className="block text-[12.5px] text-ink-muted">{m.hint}</span>
            </span>
            <input
              type="radio"
              name={id}
              checked={chosen === m.id}
              onChange={() => setChosen(m.id)}
              onClick={() => setOpen(false)}
              className="size-5 shrink-0 accent-chilli"
            />
          </label>
        ))}
      </fieldset>

      <div className="flex items-center gap-3 px-3 pt-2.5 sm:px-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="flex h-13 shrink-0 flex-col justify-center pl-1 pr-1 text-left leading-tight"
        >
          <span className="flex items-center gap-1 text-[11.5px] font-medium uppercase tracking-[0.05em] text-ink-muted">
            Send using
            <ChevronUp
              className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
              aria-hidden
            />
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[14.5px] font-medium text-heading">
            <MethodIcon id={method.id} className="size-4 shrink-0" />
            {method.name}
          </span>
        </button>

        {method.id === "quote" ? (
          <button type="button" onClick={onRequestQuote} className={cta}>
            {method.action}
          </button>
        ) : (
          <a
            href={method.id === "whatsapp" ? whatsapp : `tel:${contact.phoneHref}`}
            {...(method.id === "whatsapp" && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className={cta}
          >
            {method.action}
          </a>
        )}
      </div>
    </div>
  );
}
