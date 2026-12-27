"use client";

import { useEffect } from "react";
import { useScrollViewport } from "@/components/scroll-viewport-context";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]",
]
  .map((selector) => `${selector}:not([tabindex="-1"])`)
  .join(", ");

/**
 * What every modal panel here needs: close on Escape, keep Tab inside, lock the
 * app's scroll container, and hand focus back to whatever opened it.
 */
export function useModalPanel({
  open,
  onClose,
  panelRef,
  initialFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  panelRef: React.RefObject<HTMLElement | null>;
  initialFocusRef: React.RefObject<HTMLElement | null>;
}) {
  const viewportRef = useScrollViewport();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, panelRef]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const el = viewportRef.current;
    const previous = el?.style.overflow ?? "";

    initialFocusRef.current?.focus();
    if (el) el.style.overflow = "hidden";

    return () => {
      if (el) el.style.overflow = previous;
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open, viewportRef, initialFocusRef]);
}
