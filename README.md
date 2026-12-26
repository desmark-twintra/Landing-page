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
    page.tsx                  Landing page — all sections, anchor navigation
    layout.tsx                Fonts, metadata, JSON-LD, header/footer, quote provider
    not-found.tsx             Custom 404 on the violet hero surface
    products/[slug]/page.tsx  Per-product detail (statically generated)
    api/quote/route.ts        Enquiry endpoint — validates and logs (see below)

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
    quote/                    Enquiry form, quote drawer, provider, trigger button

  lib/
    schemas.ts                Single zod schema for the enquiry payload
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

All section artwork is layered CSS gradients — there are no image requests, so nothing
blocks first paint. Product gradients live on each product in `content/products.ts`.

Every animation is gated behind `prefers-reduced-motion`.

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

Nothing in the UI layer needs to change: both the contact form and the quote drawer go
through `submitEnquiry()` in `src/lib/enquiry.ts`, which posts to that one route.

## Branches and deployment

| Event | Result |
| --- | --- |
| PR from a feature branch into `develop` | Lint, typecheck, build |
| Merge into `develop` | Same checks, then deploy to <https://dev-desmark-twintra.vercel.app> (client demo) |
| PR from `develop` into `main` | Lint, typecheck, build |
| Merge into `main` | Same checks, then deploy to <https://desmark-twintra.vercel.app> (live) |

Cut feature branches from `develop`. If a check fails, nothing deploys and the
current site stays up. It all lives in
[`.github/workflows/ci.yml`](.github/workflows/ci.yml); Vercel's own Git
deployments are switched off in `vercel.json`.

Merge `develop` into `main` with **Create a merge commit**, not squash. Squashing
makes the two branches diverge and causes conflicts in the next release.

**GitHub Actions secrets:** `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

**Vercel project settings:** Vercel Authentication off, so clients can open the dev
site without an account, and the `EMAILJS_*` variables set for both Preview and
Production. Enquiries sent from the dev site reach the real inbox.

**Rollback:** in Vercel, open Deployments and promote the previous production
deployment. Then revert the change in Git, or the next merge will ship it again.

## Notes

- **No logo asset yet** — the original profile only had an upload placeholder, so
  `BrandMark` renders a typographic `D` lockup. Drop a real file in and swap that
  component when one exists.
- **Website field** is `null` in `content/company.ts` and shows as "Coming soon";
  set it to the live domain once there is one.
- **Custom domain** — once there is one, set `NEXT_PUBLIC_SITE_URL` in Vercel so
  canonical and OpenGraph URLs use it (see `src/lib/site.ts`), and update
  `SITE_HOST` and the environment `url` in `.github/workflows/ci.yml`.
