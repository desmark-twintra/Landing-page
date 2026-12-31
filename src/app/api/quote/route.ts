import { after, NextResponse } from "next/server";
import { send } from "@emailjs/nodejs";
import { cartItemLabel, cartLines, formatKg, totalKg, type CartItem } from "@/lib/cart";
import { cartEnquirySchema, enquirySchema, type EnquiryInput } from "@/lib/schemas";
import { contact } from "@/content/company";

/** Picks the schema on the raw payload, before anything in it is trusted. */
function hasItems(payload: unknown) {
  const items = (payload as { items?: unknown } | null)?.items;
  return items !== undefined && !(Array.isArray(items) && items.length === 0);
}

/**
 * The cart is written into the template's existing product, quantity and message
 * fields, so the EmailJS template needs no changes. Names come from our own
 * catalogue, never from the request.
 */
function cartParams(items: CartItem[], deliveryLocation?: string, note?: string) {
  return {
    product: items.map((item) => cartItemLabel(item.slug)).join(", "),
    quantity: `${formatKg(totalKg(items))} total`,
    message: [
      `Products requested:\n${cartLines(items)}`,
      `Delivery location: ${deliveryLocation || "—"}`,
      note && `Note:\n${note}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request body." },
      { status: 400 },
    );
  }

  const parsed = hasItems(payload)
    ? cartEnquirySchema.safeParse(payload)
    : enquirySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some fields need attention.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const { website, items, ...enquiry }: EnquiryInput & { items?: CartItem[] } =
    parsed.data;

  // Honeypot tripped — accept silently so bots get no signal, but send nothing on.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const templateParams = {
    to_email: contact.email,
    from_name: enquiry.name,
    from_email: enquiry.email,
    company: enquiry.company || "—",
    phone: enquiry.phone || "—",
    buyer_type: enquiry.buyerType,
    ...(items
      ? cartParams(items, enquiry.deliveryLocation, enquiry.message)
      : {
          product: enquiry.product || "General enquiry",
          quantity: enquiry.quantity ? `${enquiry.quantity} kg` : "—",
          message: enquiry.message,
        }),
  };

  const emailjsOptions = {
    publicKey: process.env.EMAILJS_PUBLIC_KEY!,
    privateKey: process.env.EMAILJS_PRIVATE_KEY!,
  };

  try {
    await send(
      process.env.EMAILJS_SERVICE_ID!,
      process.env.EMAILJS_TEMPLATE_ID!,
      templateParams,
      emailjsOptions,
    );
  } catch (err) {
    console.error("[enquiry email failed]", err);
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't send that just now. Please email us directly.",
      },
      { status: 502 },
    );
  }

  // Confirmation email back to the buyer — best-effort, since a failure here
  // shouldn't block the "enquiry received" success state (we already have it).
  // `after` keeps the function alive until it is sent; Vercel may otherwise
  // freeze it as soon as the response has gone out.
  const autoReplyTemplate = process.env.EMAILJS_AUTOREPLY_TEMPLATE_ID;
  if (autoReplyTemplate) {
    after(() =>
      send(
        process.env.EMAILJS_SERVICE_ID!,
        autoReplyTemplate,
        templateParams,
        emailjsOptions,
      ).catch((err) => console.error("[auto-reply email failed]", err)),
    );
  }

  return NextResponse.json({ ok: true });
}
