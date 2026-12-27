import type { Metadata } from "next";
import { Outfit, Ubuntu } from "next/font/google";
import { company, homeSeo } from "@/content/company";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/sections/site-header";
import { MobileCtaBar } from "@/components/sections/mobile-cta-bar";
import { DesktopWhatsAppButton } from "@/components/sections/desktop-whatsapp-button";
import { Footer } from "@/components/sections/footer";
import { CartProvider } from "@/components/cart/cart-provider";
import { QuoteProvider } from "@/components/quote/quote-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollViewportProvider } from "@/components/scroll-viewport-context";
import { AppScrollArea } from "@/components/app-scroll-area";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeSeo.title,
    template: `%s · ${company.name}`,
  },
  description: homeSeo.description,
  keywords: [
    "dried red chilli supplier",
    "Teja chilli",
    "Sannam chilli",
    "chilli powder wholesale",
    "Gundu chilli supplier",
    "tamarind wholesale",
    "garlic wholesale India",
    "coriander seeds supplier",
    "green cardamom supplier",
    "Ponni rice wholesale",
    "agricultural trading LLP",
    "FSSAI registered spice trader",
    "Chennai spice trading",
  ],
  authors: [{ name: company.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    title: homeSeo.title,
    description: homeSeo.description,
    locale: "en_IN",
    url: "/",
    images: [OG_IMAGE],
  },
  /* Card type only. Next fills the title, description and image from each page's
     own `openGraph`; set here, they would override every page's. */
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  /* Set NEXT_PUBLIC_GSC_VERIFICATION in Vercel once Search Console is claimed;
     unset, the field is omitted rather than emitting an empty meta tag. */
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      // next-themes stamps the theme class onto <html> before paint, which the
      // server render cannot predict.
      suppressHydrationWarning
      className={`${outfit.variable} ${ubuntu.variable} h-full antialiased`}
    >
      <head>
        {/*
          Hide the home hero's image until its drop-in starts. The browser paints
          the server's HTML long before React hydrates, so without this the image
          would show settled in place and then jump up to fall. Only the image:
          the headline and text stay visible throughout. See globals.css.

          With reduced motion there is no intro, so nothing is hidden.
        */}
        <script
          // No user input reaches this; it only reads a media query.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-hero-pile-hidden','')}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex h-full flex-col overflow-hidden bg-surface">
        <JsonLd data={[organizationJsonLd, webSiteJsonLd]} />

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollViewportProvider>
            <QuoteProvider>
              <CartProvider>
                <SiteHeader />
                <AppScrollArea>
                  <main className="flex-1">{children}</main>
                  <Footer />
                </AppScrollArea>
                <MobileCtaBar />
                <DesktopWhatsAppButton />
              </CartProvider>
            </QuoteProvider>
          </ScrollViewportProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
