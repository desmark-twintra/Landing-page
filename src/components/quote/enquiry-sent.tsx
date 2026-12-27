import { Check } from "lucide-react";
import { contact } from "@/content/company";

/** The confirmation shown once an enquiry has gone through. */
export function EnquirySent({ action }: { action: React.ReactNode }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-2xl border border-success/25 bg-success/[0.06] px-6 py-12 text-center"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
        <Check className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-2xl text-heading">Enquiry received</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-mid">
        Thank you — we&apos;ve got your details and will come back to you personally.
        For anything urgent, reach us at{" "}
        <a
          href={`mailto:${contact.email}`}
          className="font-medium text-accent underline underline-offset-2"
        >
          {contact.email}
        </a>
        .
      </p>
      {action}
    </div>
  );
}
