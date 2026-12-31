"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronRight } from "lucide-react";
import { cartItemLabel, formatKg, type CartItem } from "@/lib/cart";
import { useReducedMotionSafe } from "@/lib/hydration";
import { AddToCartDialog } from "./add-to-cart-dialog";

const TOAST_MS = 5000;

/** `editing` opens the sheet on an item already in the cart, to change it. */
type OpenSheet = (slug: string, options?: { editing?: boolean }) => void;

const AddToCartContext = createContext<OpenSheet | null>(null);

/** Opens the add-to-cart sheet for a product. */
export function useAddToCart() {
  const openFor = useContext(AddToCartContext);
  if (!openFor) {
    throw new Error("useAddToCart must be used inside <CartProvider>");
  }
  return openFor;
}

/**
 * Owns the one add-to-cart sheet every product button shares, and the "added"
 * toast that follows it. The cart's contents live in `lib/use-cart.ts` and need
 * no provider.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  /* `session` changes on every opening, so the sheet always starts fresh. */
  const [request, setRequest] = useState<{
    slug: string;
    editing: boolean;
    session: number;
  } | null>(null);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<CartItem | null>(null);

  const openFor = useCallback<OpenSheet>((slug, { editing = false } = {}) => {
    setRequest((current) => ({
      slug,
      editing,
      session: (current?.session ?? 0) + 1,
    }));
    setAdded(null);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const onAdded = useCallback((item: CartItem) => {
    setOpen(false);
    setAdded(item);
  }, []);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <AddToCartContext.Provider value={openFor}>
      {children}
      <AddedToast item={added} />
      <AddToCartDialog
        open={open}
        slug={request?.slug}
        editing={request?.editing ?? false}
        session={request?.session ?? 0}
        onClose={close}
        onAdded={onAdded}
      />
    </AddToCartContext.Provider>
  );
}

/** Sits just above the mobile bar, which carries its own "View cart". */
function AddedToast({ item }: { item: CartItem | null }) {
  const reduced = useReducedMotionSafe();
  const onCartPage = usePathname() === "/cart";

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-4 lg:bottom-8"
    >
      <AnimatePresence>
        {item && (
          <motion.div
            className="pointer-events-auto flex min-h-13 max-w-full items-center gap-3 rounded-2xl bg-[#1f5a3a] py-2 pl-4 pr-4 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Check className="size-4.5 shrink-0" aria-hidden />
            <p className="min-w-0 text-[14px] leading-snug">
              <span className="font-semibold">{cartItemLabel(item.slug)}</span>
              {`, ${formatKg(item.quantity)} in your cart`}
            </p>
            {!onCartPage && (
              <Link
                href="/cart"
                className="ml-2 hidden h-10 shrink-0 items-center gap-1 rounded-xl bg-white/15 px-4 text-[14px] font-semibold transition-colors hover:bg-white/25 lg:flex"
              >
                View cart
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
