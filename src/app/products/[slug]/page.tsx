import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAttributes,
  getProduct,
  getRelated,
  getVarieties,
  products,
  tradeTerms,
} from "@/content/products";
import { company } from "@/content/company";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProductGrid } from "@/components/sections/products";
import { ProductAction, ProductCta } from "@/components/sections/product-cta";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);

  if (!product) return { title: "Product not found" };

  const title = product.seoTitle ?? `${product.name} Supplier`;
  const description = `${product.summary} Supplied in bulk by ${company.name}, Chennai.`;

  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${title} · ${company.name}`,
      description,
      type: "article",
      url: `/products/${product.slug}`,
    },
  };
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);

  if (!product) notFound();

  const parent = product.line ? getProduct(product.line) : undefined;
  const varieties = getVarieties(product.slug);
  const related = getRelated(product);

  return (
    <>
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(product)]} />

      {/* ─── Product hero ─── */}
      <section className="on-dark relative isolate overflow-hidden bg-panel pt-28 sm:pt-32">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 15% 10%, rgba(192,57,43,0.22) 0%, transparent 60%), radial-gradient(ellipse 55% 50% at 90% 85%, rgba(184,146,42,0.16) 0%, transparent 58%)",
          }}
        />

        <Container className="pb-16 sm:pb-20">
          <Link
            href={parent ? `/products/${parent.slug}` : "/products"}
            className="inline-flex items-center gap-2 text-[13px] text-panel-ink/55 transition-colors hover:text-panel-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {parent ? `All ${parent.name.toLowerCase()}` : "All products"}
          </Link>

          {/* Media leads, copy follows — on mobile that puts the product in
              front of the buyer before a word of description. */}
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
            {/* Photo, tinted with the product's gradient */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-panel-ink/12">
              <Image
                src={product.image}
                alt={product.imageAlt ?? product.name}
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0 opacity-50 mix-blend-multiply"
                style={{ backgroundImage: product.gradient }}
              />
              <span
                aria-hidden
                className="bg-grain absolute inset-0 opacity-[0.2] mix-blend-overlay"
              />
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                {product.category}
              </p>
              <h1 className="mt-4 font-display text-[2.4rem] leading-[1.08] tracking-[-0.02em] text-panel-ink text-balance-tight sm:text-[3.2rem]">
                {product.name}
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-[1.75] text-panel-ink/60">
                {product.about ? product.description : product.summary}
              </p>

              <div className="mt-8">
                <ProductAction product={product} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Detail ─── */}
      <Section className="bg-paper-dots">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-accent/60" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                About This Line
              </span>
            </div>

            {product.heading && (
              <h2 className="mt-5 max-w-xl font-display text-[1.75rem] leading-[1.18] tracking-[-0.01em] text-heading text-balance-tight sm:text-[2.1rem]">
                {/* Non-breaking, so a wrapped line never starts with the dash */}
                {product.heading.replace(" –", "\u00a0–")}
              </h2>
            )}

            <div className="mt-6 max-w-xl space-y-5 text-[16px] leading-[1.8] text-ink-mid">
              {(product.about ?? [product.description]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-outline/12 bg-card px-3.5 py-1.5 text-[12.5px] text-ink-mid"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={2}>
            <div className="overflow-hidden rounded-2xl border border-cream-line bg-card">
              <div className="border-b border-cream-line px-6 py-5">
                <h2 className="font-display text-[1.25rem] text-heading">
                  Product attributes
                </h2>
              </div>
              <dl>
                {getAttributes(product).map((attr) => (
                  <div
                    key={attr.label}
                    className="flex flex-col gap-1 border-b border-cream-line px-6 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="w-36 shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {attr.label}
                    </dt>
                    <dd className="text-[14px] leading-[1.55] text-heading">
                      {attr.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-cream-line bg-card">
              <div className="border-b border-cream-line px-6 py-5">
                <h2 className="font-display text-[1.25rem] text-heading">Trade terms</h2>
              </div>
              <dl>
                {(product.tradeTerms ?? tradeTerms).map((term) => (
                  <div
                    key={term.label}
                    className="flex flex-col gap-1 border-b border-cream-line px-6 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="w-36 shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {term.label}
                    </dt>
                    <dd className="text-[14px] leading-[1.55] text-heading">
                      {term.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {varieties.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-[1.75rem] leading-tight text-heading sm:text-[2.1rem]">
              {product.varietiesHeading}
            </h2>
            <ProductGrid products={varieties} />
          </div>
        )}

        <Reveal delay={1}>
          <ProductCta product={product} />
        </Reveal>
      </Section>

      {/* ─── Related ─── */}
      <Section className="border-t border-cream-line bg-cream-deep/40 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-[1.75rem] leading-tight text-heading sm:text-[2.1rem]">
            Other lines we trade
          </h2>
          <Link
            href="/products"
            className="hidden shrink-0 items-center gap-1.5 text-[13.5px] font-medium text-heading transition-colors hover:text-accent sm:inline-flex"
          >
            View all
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {related.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={i}>
              <Link
                href={`/products/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-line bg-card transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_24px_48px_-26px_rgba(30,17,64,0.35)]"
              >
                <span aria-hidden className="relative block aspect-[16/9] w-full">
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-50 mix-blend-multiply"
                    style={{ backgroundImage: item.gradient }}
                  />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-display text-[1.15rem] text-heading">
                    {item.name}
                  </span>
                  <span className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
                    {item.summary}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
