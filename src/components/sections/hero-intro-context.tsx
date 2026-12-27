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
 * On a full page load one product lands centred and alone, holds, then travels
 * into its grid cell while the copy fades up behind it. Both the animation and
 * the copy need the same timeline, so the requestAnimationFrame loop lives here
 * rather than in either of them. Once that has finished, the products rotate in
 * place: no fall, and never two on screen at once.
 *
 * The product is chosen by the script in the root layout, which stamps
 * `data-hero-product` on <html> before first paint. That attribute stays the
 * source of truth for the colours and the image (see globals.css); the state
 * here mirrors it for everything React renders.
 */

/** Seconds into the entry when the pile lands and the dust fires. */
export const IMPACT = 0.55;
/** The centred beauty beat ends; the pile starts moving. */
export const HOLD_END = 1.7;
/** The pile has arrived in its slot. */
export const MOVE_END = 3.0;
/** Copy begins revealing — slightly before arrival, so the page is not dead. */
export const CONTENT = 2.75;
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
  /** True once the copy should be visible and interactive. */
  revealed: boolean;
  /** Pixels the pile must shift to sit centred in the viewport. On desktop the
      correction is horizontal; when the hero stacks it is mostly vertical,
      because the hidden copy still occupies its grid row. */
  offset: number;
  offsetY: number;
  /** Ref for the element whose centre is measured against the viewport. */
  measureRef: React.RefObject<HTMLDivElement | null>;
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

export function HeroIntroProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotionSafe();
  const measureRef = useRef<HTMLDivElement>(null);

  /* The server cannot know whether the intro has played, so it renders the
     settled, content-visible frame — the same one a returning visitor gets.
     The intro, if it runs, starts in an effect below. */
  const [T, setT] = useState(ENTRY_END);
  const [offset, setOffset] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  const [active, setActive] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const activeRef = useRef(0);
  /* Bumped by every change of product, so an overtaken one knows to give up. */
  const swapId = useRef(0);

  /**
   * Distance from the pile's own centre to the centre of the viewport, on both
   * axes. Both are needed: on desktop the correction is horizontal (the pile
   * sits in the right-hand column), while on a stacked layout it is mostly
   * vertical, because the hidden copy still reserves its grid row and pushes
   * the pile into the lower half of the screen.
   */
  const measure = useCallback(() => {
    const el = measureRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setOffset(rect.left + rect.width / 2 - window.innerWidth / 2);
    setOffsetY(rect.top + rect.height / 2 - window.innerHeight / 2);
  }, []);

  /**
   * Rewind before the browser paints.
   *
   * The server has to emit the settled, content-visible frame — it cannot know
   * which product this visitor is due, and shipping hidden copy would put
   * the `h1` out of reach of anything that does not run scripts. That leaves a
   * window where the finished hero is in the DOM but the intro is about to
   * start, and a plain `useEffect` runs *after* paint, so the copy flashed on
   * screen for a frame before hiding.
   *
   * `useLayoutEffect` commits synchronously between mutation and paint, so the
   * rewind lands in the same frame the browser first draws. Measuring here too
   * means the pile is already centred on that first frame rather than jumping.
   */
  useIsomorphicLayoutEffect(() => {
    /* The server rendered the first product; switch to the one on <html>. */
    const chosen = heroProducts.findIndex(
      (p) => p.id === document.documentElement.dataset.heroProduct,
    );
    if (chosen > 0) {
      activeRef.current = chosen;
      setActive(chosen);
    }

    if (reduced || introPlayed) {
      /* `reduced` is always false on the hydration pass, so this has already run
         once and rewound the clock. Nothing will tick it forward again, and at
         zero the copy is hidden: put it back at the settled end. */
      setT(ENTRY_END);
      document.documentElement.removeAttribute("data-hero-pile-hidden");
      return;
    }
    measure();
    setT(0);
    /* The pile can be shown the moment its offset is known — by this point the
       transform for T=0 is committed, so its first visible frame is the centred
       one. The copy stays hidden until the reveal, which is why the two are
       released by separate attributes rather than one. */
    document.documentElement.removeAttribute("data-hero-pile-hidden");
  }, [reduced, measure]);

  useEffect(() => {
    measure();
    const el = measureRef.current;
    if (!el) return;
    /* The cell's own size and the viewport both matter, so watch both. */
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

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
      if (!cancelled) raf = requestAnimationFrame(tick);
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
    const el = measureRef.current;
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

  const revealed = T >= CONTENT;

  /* Hand control back to React. The pre-paint rule uses `!important` to win the
     first frame, so it has to be released the moment the copy is due, or it
     would pin the copy hidden for good. Dropping the attribute lets the normal
     Tailwind transition play the reveal. */
  useIsomorphicLayoutEffect(() => {
    if (!revealed) return;
    document.documentElement.removeAttribute("data-hero-intro");
  }, [revealed]);

  return (
    <HeroIntroContext.Provider
      value={{
        T,
        revealed,
        offset,
        offsetY,
        measureRef,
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
