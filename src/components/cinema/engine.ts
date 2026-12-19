/** Motion engine for the page: one animation clock, smooth scrolling and shared maths. */
import { useSyncExternalStore } from "react";

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
/** Smoothstep between two edges. */
export const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
export const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
/** Rises at `from`, holds, then falls at `to`. */
export const pulseBetween = (from: number, to: number, value: number, edge = 0.02) =>
  smooth(from - edge, from, value) * (1 - smooth(to, to + edge, value));
/** Frame-rate independent easing factor. */
export const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

type FrameCallback = (dt: number) => void;
type SmoothScroller = {
  raf: (time: number) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
  scrollTo: (
    target: number | HTMLElement,
    options?: { duration?: number; easing?: (t: number) => number },
  ) => void;
};

const callbacks = new Set<FrameCallback>();
let scroller: SmoothScroller | null = null;
let frame = 0;
let previous = 0;

function loop(now: number) {
  const dt = Math.min(0.05, (now - previous) / 1000 || 0);
  previous = now;
  scroller?.raf(now);
  callbacks.forEach((callback) => callback(dt));
  frame = callbacks.size || scroller ? requestAnimationFrame(loop) : 0;
}

function wake() {
  if (frame) return;
  previous = performance.now();
  frame = requestAnimationFrame(loop);
}

export function onFrame(callback: FrameCallback) {
  callbacks.add(callback);
  wake();
  return () => {
    callbacks.delete(callback);
  };
}

export function startSmoothScroll() {
  let cancelled = false;
  void import("lenis").then(({ default: Lenis }) => {
    if (cancelled) return;
    scroller = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
    wake();
  });
  return () => {
    cancelled = true;
    scroller?.destroy();
    scroller = null;
  };
}

/** Freezes the page behind a dialog, for both native and smooth scrolling. */
export function lockScroll() {
  const before = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  scroller?.stop();
  return () => {
    document.body.style.overflow = before;
    scroller?.start();
  };
}

export function scrollToId(id: string) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) return false;
  if (scroller) {
    scroller.scrollTo(target, { duration: 1.4, easing: (t) => 1 - (1 - t) ** 4 });
  } else {
    const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "auto" });
  }
  history.replaceState(null, "", id === "top" ? location.pathname + location.search : `#${id}`);
  return true;
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useDevice() {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const wide = useMedia("(min-width: 861px)");
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  return { reduced, wide, fine };
}
