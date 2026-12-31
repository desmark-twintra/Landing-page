"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { heroProducts, type HeroProduct } from "@/content/hero-products";
import { useReducedMotionSafe } from "@/lib/hydration";

/* `useLayoutEffect` has no meaning on the server and React warns when it is
   called there, so fall back to `useEffect` for the render that never paints. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The hero's clock, and which product it is showing.
 *
 * On a full page load the first product drops into its slot and lands with a
 * burst of dust; after that the products rotate in place, never two on screen at
 * once. The copy takes no part in the intro: it is readable from the first
 * painted frame, which is also why every load opens on the product the server
 * rendered. Starting on another one would change the headline under the reader.
 *
 * `data-hero-product` on <html> is the source of truth for the colours and the
 * image (see globals.css); the state here mirrors it for everything React
 * renders. It is absent until the first rotation, which means chilli.
 */

/** Seconds into the entry when the pile lands and the dust fires. */
export const IMPACT = 0.55;
/** Everything settled; only the idle float continues past here. */
export const ENTRY_END = 3.6;

/** Each product is on screen for this long, fade included. */
const ROTATE_MS = 7000;
/** The old product fades out, then the new one fades in over the same time. */
export const SWAP_MS = 380;
/** Longest the fall waits for its image before playing regardless. */
const IMAGE_WAIT_MS = 1200;

/* In memory, so it lasts exactly as long as the page load: a refresh replays
   the intro, while coming back from /products through a link does not. */
let introPlayed = false;

type HeroIntro = {
  /** Elapsed seconds since the intro started. */
  T: number;
  /** Ref for the image slot, whose width scales the animation. */
  slotRef: React.RefObject<HTMLDivElement | null>;
  product: HeroProduct;
  /** True while the outgoing product fades away, before `product` changes. */
  swapping: boolean;
  paused: boolean;
  /** False when the visitor prefers reduced motion: nothing auto-advances. */
  rotates: boolean;
  goTo: (index: number) => void;
  togglePaused: () => void;
  /** Hovering or tabbing into the product area holds the rotation. */
  setHeld: (held: boolean) => void;
};

const HeroIntroContext = createContext<HeroIntro | null>(null);

export function useHeroIntro(): HeroIntro {
  const ctx = useContext(HeroIntroContext);
  if (!ctx) {
    throw new Error("useHeroIntro must be used inside <HeroIntroProvider>");
  }
  return ctx;
}

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

function heroImage(index: number) {
  return document.querySelector<HTMLImageElement>(
    `[data-hero-image="${heroProducts[index].id}"] img`,
  );
}

/** Starts the download if need be, and resolves once the image can be drawn. A
    failed or slow image resolves too: the hero must never wait on one for good. */
function imageReady(index: number) {
  const img = heroImage(index);
  if (!img) return Promise.resolve();
  img.loading = "eager";
  return Promise.race([img.decode().catch(() => {}), wait(IMAGE_WAIT_MS)]);
}

/** Lets the pile show. The head script hides it until its drop is due. */
function showPile() {
  document.documentElement.removeAttribute("data-hero-pile-hidden");
}

export function HeroIntroProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotionSafe();
  const slotRef = useRef<HTMLDivElement>(null);

  /* The server cannot know whether the intro has played, so it renders the
     settled frame — the same one a returning visitor gets.
     The intro, if it runs, starts in an effect below. */
  const [T, setT] = useState(ENTRY_END);

  const [active, setActive] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const activeRef = useRef(0);
  /* Bumped by every change of product, so an overtaken one knows to give up. */
  const swapId = useRef(0);

  /* Rewind before the browser paints, so the pile is never seen settled in its
     slot and then jumping up to fall. */
  useIsomorphicLayoutEffect(() => {
    /* Coming back through a link: pick up the product the rotation had reached. */
    const chosen = heroProducts.findIndex(
      (p) => p.id === document.documentElement.dataset.heroProduct,
    );
    if (chosen > 0) {
      activeRef.current = chosen;
      setActive(chosen);
    }

    if (reduced || introPlayed) {
      /* `reduced` is always false on the hydration pass, so this has already run
         once and rewound the clock. Nothing will tick it forward again: put it
         back at the settled end. */
      setT(ENTRY_END);
      showPile();
      return;
    }
    setT(0);
  }, [reduced]);

  /**
   * This effect deliberately runs more than once, and must stay safe when it
   * does. `useReducedMotionSafe` reports false for the hydration pass and the
   * real preference on the render straight after, and React's Strict Mode
   * double-invokes effects in development.
   *
   * The safety comes from the flag being written when the intro *finishes*,
   * never when it starts: a re-run simply restarts the clock from zero, which
   * is visually correct. An earlier version marked it played up front and so
   * suppressed the animation it was about to run — nothing ever drew.
   *
   * When the intro is skipped the clock still runs, from its settled end, since
   * the idle float, the glow pulse and the drifting motes are functions of T.
   */
  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    let cancelled = false;
    const from = introPlayed ? ENTRY_END : 0;
    /* The clock starts on the first frame rather than here, so the entry plays
       from T=0 without a synchronous rewind during the effect. */
    let start = 0;
    const tick = (now: number) => {
      if (start === 0) start = now;
      const elapsed = from + (now - start) / 1000;
      setT(elapsed);
      /* Only once it has actually finished, so a visitor who navigates away
         mid-animation still gets it when they come back. */
      if (elapsed >= ENTRY_END) introPlayed = true;
      raf = requestAnimationFrame(tick);
    };
    /* The fall takes half a second, so starting it before its image has arrived
       would drop nothing at all. */
    const ready = introPlayed ? Promise.resolve() : imageReady(activeRef.current);
    ready.then(() => {
      if (cancelled) return;
      showPile();
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  /* ---- rotation ---- */

  const goTo = useCallback(async (index: number) => {
    const id = ++swapId.current;
    const overtaken = () => swapId.current !== id;
    if (index === activeRef.current) {
      setSwapping(false);
      return;
    }
    await imageReady(index);
    if (overtaken()) return;
    setSwapping(true);
    await wait(SWAP_MS);
    if (overtaken()) return;
    /* Image and background follow the attribute, the words follow the state.
       Everything is faded out here, so none of it is seen changing. */
    document.documentElement.dataset.heroProduct = heroProducts[index].id;
    activeRef.current = index;
    setActive(index);
    setSwapping(false);
  }, []);

  /* Leaving the page mid-swap must not repaint <html> afterwards. */
  useEffect(() => () => void swapId.current++, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const el = slotRef.current;
    const io = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    if (el) io.observe(el);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
    };
  }, []);

  const entered = T >= ENTRY_END;
  const rotating =
    entered && !reduced && !paused && !held && !swapping && onScreen && tabVisible;

  useEffect(() => {
    if (!rotating) return;
    const next = (active + 1) % heroProducts.length;
    /* Fetch it now, so it is there when its turn comes. */
    void imageReady(next);
    const timer = setTimeout(() => void goTo(next), ROTATE_MS - SWAP_MS);
    return () => clearTimeout(timer);
  }, [rotating, active, goTo]);

  const togglePaused = useCallback(() => setPaused((p) => !p), []);

  return (
    <HeroIntroContext.Provider
      value={{
        T,
        slotRef,
        product: heroProducts[active],
        swapping,
        paused,
        rotates: !reduced,
        goTo,
        togglePaused,
        setHeld,
      }}
    >
      {children}
    </HeroIntroContext.Provider>
  );
}
