"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useScrollViewport } from "@/components/scroll-viewport-context";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Desktop-only floating WhatsApp button. Mirrors SiteHeader's own "past the
 * hero" scroll threshold so it appears at the same moment the header itself goes
 * solid, rather than competing with the hero on first load. Absent on /cart,
 * whose own WhatsApp button sends the buyer's list along.
 */
export function DesktopWhatsAppButton() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const viewportRef = useScrollViewport();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const el = viewportRef.current;
    if (!el) return;

    function onScroll() {
      setScrolled(el!.scrollTop > el!.clientHeight * 0.72);
    }

    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [isHome, viewportRef]);

  if (pathname === "/cart" || (isHome && !scrolled)) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden lg:block">
      {/* The bob lives on the wrapper so it composes with the anchor's own
          hover lift instead of the two transforms overwriting each other. */}
      <span className="relative block animate-fab-float">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-fab-ring"
        />
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="size-5.5" />
        </a>
      </span>
    </div>
  );
}
