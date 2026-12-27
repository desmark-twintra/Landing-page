# Desmark Twintra

Company site for **Desmark Twintra LLP** — an Indian agricultural trading LLP specialising in chillies and chilli variants.

Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript, and **bun** for package management.

## Getting started

```bash
bun install
bun dev        # http://localhost:3000
bun run build  # production build
bun run lint   # eslint
```

## Structure

```
src/
  app/
    page.tsx                  Landing page — hero, products and teasers
    about/, contact/          About and contact pages
    products/page.tsx         Product catalogue, in tabs
    layout.tsx                Fonts, metadata, JSON-LD, header/footer, cart + quote providers
    not-found.tsx             Custom 404 on the violet hero surface
    products/[slug]/page.tsx  Per-product detail (statically generated)
    cart/page.tsx             Cart — edit quantities, then quote / WhatsApp / call
    api/quote/route.ts        Enquiry endpoint — validates and emails (see below)

  content/                    ALL COPY LIVES HERE — edit text without touching JSX
    company.ts                Name, tagline, contact details, certifications, nav, about
    products.ts               Chilli lines, services, tabs + shared trade terms
    catalogue/                One file per product line (main page + varieties)
    journey.ts                3-phase roadmap
    why.ts                    "Why Choose Us" cards
    vision-mission.ts         Vision & Mission
    compliance.ts             MCA / MSME / FSSAI / GST credentials

  components/
    ui/                       Container, Section, SectionHeading, Button, Badge,
                              BrandMark, Reveal (scroll-in wrapper)
    sections/                 One file per page section
    cart/                     Add-to-cart button and popup, kg field, cart page view
    quote/                    Enquiry form, header quote drawer, provider, trigger button

  lib/
    cart.ts                   Cart rules and labels, shared by browser and API
    use-cart.ts               The live cart (localStorage) and its hook
    schemas.ts                zod schemas for the enquiry payload
    enquiry.ts                Client-side submit entry point
    utils.ts                  cn() class merger
```

## Editing content

Nearly every visible string is in `src/content/`. Changing a product name, adding a
certification, or rewording a phase only means editing one of those files.

Two conventions worth knowing:

- **Line breaks in titles** — a `\n` in a `title` field renders as a deliberate line break.
- **Highlighted phrases** — wrapping text in `{{double braces}}` in `company.ts`
  renders it with the chilli-red underline treatment.

### Product specs and search titles

- **`specs`** on a product or variety holds confirmed facts: heat level, colour value,
  moisture, packing sizes, minimum order and source region. Filled fields appear on the
  product page and in its structured data; empty ones are hidden. Only enter values the
  client has confirmed.
- **`seoTitle`** sets the title shown in search results. Without one, it is
  "{name} Supplier". The home page's is `homeSeo` in `company.ts`.

## Design system

Brand palette carried over from the original company profile, defined as Tailwind v4
tokens in `src/app/globals.css`:

| Token | Value | Use |
| --- | --- | --- |
| `cream` | `#FAF6EE` | page background |
| `forest` / `forest-mid` / `forest-light` | `#1B3A2D` / `#2D5A3F` / `#4A8C60` | headings, dark sections, active states |
| `chilli` / `chilli-warm` | `#C0392B` / `#E05F3A` | primary accent, CTAs |
| `amber` / `gold` | `#D4880A` / `#B8922A` | pending badges |
| `violet-*` | ramp | **hero surface only** |

Fonts: **Outfit** (body + display) + **Ubuntu** (loaded, not yet a default role), self-hosted via `next/font`.

Product photos live in `public/products/` and go through `next/image`. Each product also
has a CSS gradient, in its content file, that tints its photo.

Every animation is gated behind `prefers-reduced-motion`.

## The cart

Buyers add products with a quantity in kg, then send the whole list from `/cart` as a
quote request, a pre-written WhatsApp message, or a call. There are no prices and no
payment. The cart lives in the buyer's own browser (`localStorage`); nothing is stored
on the server.

- A main product (e.g. Rice) asks for a variety first. "Not sure yet" adds the main
  product itself, shown as "Rice (variety to be advised)".
- Delivery city and requests are typed in the cart itself, so the quote form and the
  WhatsApp message both carry them.
- Products in the `services` group can't be added; their pages link to `/contact`.
- "Request Quote" lives only in the header. Its form attaches the cart automatically.
- The cart empties after a quote is sent, but not after WhatsApp, since the site can't
  tell whether that message was sent.

## The contact form

The enquiry UI works end to end and delivers real mail via
[EmailJS](https://www.emailjs.com), server-side through
[`src/app/api/quote/route.ts`](src/app/api/quote/route.ts). That route validates
the payload with the shared zod schema, absorbs honeypot submissions silently,
sends the enquiry, then fires a best-effort auto-reply to the buyer. Delivery
failures return `{ ok: false }` with a 502; the form surfaces the message and
lets the user retry.

**Destination inbox:** `contact.email` in
[`src/content/company.ts`](src/content/company.ts) — passed to the template as
`to_email`. The EmailJS template's own "To Email" field must be set to
`{{to_email}}` for that to take effect.

**Credentials** live in `.env` (git-ignored); see `.env.example` for the five
`EMAILJS_*` keys. None are `NEXT_PUBLIC_*`, so the private key stays server-side.

The contact form, the quote drawer and the cart page all go through `submitEnquiry()` in
`src/lib/enquiry.ts`, which posts to that one route. Cart items are written into the
template's existing `product`, `quantity` and `message` fields, so the EmailJS template
needs no changes.

## Branches and deployment

| Event | Result |
| --- | --- |
| PR into `develop` or `main` | GitHub Actions runs lint, typecheck and build |
| Merge into `develop` | Vercel project `dev-desmark-twintra` deploys <https://dev-desmark-twintra.vercel.app> (client demo) |
| Merge into `main` | Vercel project `landing-page` deploys <https://desmark-twintra.vercel.app> (live) |

Cut feature branches from `develop`. The checks live in
[`.github/workflows/ci.yml`](.github/workflows/ci.yml). Vercel deploys whatever
reaches `develop` or `main` without waiting for them, so only merge a PR once its
checks are green. `vercel.json` stops other branches from deploying.

Merge `develop` into `main` with **Create a merge commit**, not squash. Squashing
makes the two branches diverge and causes conflicts in the next release.

**Vercel project settings:** set the production branch (Settings → Environments →
Production → Branch Tracking) to `main` in `landing-page` and `develop` in
`dev-desmark-twintra`. Both projects need the `EMAILJS_*` variables for Production
and access to system environment variables, which the dev site's `noindex` header
relies on. Enquiries sent from the dev site reach the real inbox.

**Site address:** `landing-page` must have `NEXT_PUBLIC_SITE_URL` set to
`https://desmark-twintra.vercel.app` for Production. Canonical tags, `robots.txt`,
`sitemap.xml` and social cards all use it. The build fails if the address contains
`prod-desmark`, a dead address that once kept the site out of Google. Leave the
variable unset on `dev-desmark-twintra`.

**Search Console:** set `NEXT_PUBLIC_GSC_VERIFICATION` on `landing-page` to the
verification code, then redeploy.

**Rollback:** in Vercel, open Deployments and promote the previous production
deployment. Then revert the change in Git, or the next merge will ship it again.

## Notes

- **No logo asset yet** — the original profile only had an upload placeholder, so
  `BrandMark` renders a typographic `D` lockup. Drop a real file in and swap that
  component when one exists.
- **Custom domain** — once there is one, change `NEXT_PUBLIC_SITE_URL` on the live
  Vercel project, and `contact.website` in `content/company.ts`.
