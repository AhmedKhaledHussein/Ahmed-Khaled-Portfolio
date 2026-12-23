/** Motion engine for the page: one animation clock, smooth scrolling and shared maths. */
import { useSyncExternalStore } from "react";

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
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

type Job = { run: FrameCallback; near: boolean };

/** The loop sleeps this long after the last scroll, pointer or key event. */
const AWAKE_MS = 1400;
const jobs = new Map<Element, Set<Job>>();
let scroller: SmoothScroller | null = null;
let observer: IntersectionObserver | null = null;
let frame = 0;
let previous = 0;
let clock = 0;
let awakeUntil = 0;
let listening = false;

function loop(now: number) {
  const dt = Math.min(0.05, (now - previous) / 1000 || 0);
  previous = now;
  // Lenis gets our own clock, so a pause between gestures is never read as one huge step.
  clock += dt * 1000;
  scroller?.raf(clock);
  for (const set of jobs.values()) for (const job of set) if (job.near) job.run(dt);
  frame = now < awakeUntil ? requestAnimationFrame(loop) : 0;
}

/** Runs the loop for a moment. Nothing is computed while the page is at rest. */
export function wake() {
  awakeUntil = performance.now() + AWAKE_MS;
  if (frame) return;
  previous = performance.now();
  frame = requestAnimationFrame(loop);
}

function listen() {
  if (listening) return;
  listening = true;
  for (const type of ["scroll", "wheel", "pointermove", "touchmove", "resize", "keydown"])
    window.addEventListener(type, wake, { passive: true });
}

/** Calls back once per frame, but only while `element` is on or near the screen. */
export function onFrame(element: Element, run: FrameCallback) {
  listen();
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const job of jobs.get(entry.target) ?? []) job.near = entry.isIntersecting;
      }
      wake();
    },
    { rootMargin: "25% 0px" },
  );
  const job: Job = { run, near: true };
  const set = jobs.get(element) ?? new Set<Job>();
  set.add(job);
  jobs.set(element, set);
  observer.observe(element);
  wake();
  return () => {
    set.delete(job);
    if (set.size) return;
    jobs.delete(element);
    observer?.unobserve(element);
  };
}

export function startSmoothScroll() {
  let cancelled = false;
  void import("lenis").then(({ default: Lenis }) => {
    if (cancelled) return;
    listen();
    scroller = new Lenis({ lerp: 0.16, smoothWheel: true, syncTouch: false });
    wake();
  });
  return () => {
    cancelled = true;
    scroller?.destroy();
    scroller = null;
  };
}

/**
 * Lets everything outside the viewport rest: looping motion pauses, and the browser skips the
 * layout, paint and graphics memory of sections that are out of sight.
 */
export function restOffscreen(root: HTMLElement) {
  const sections = [...root.querySelectorAll<HTMLElement>("main > section, .footer")];
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        entry.target.toggleAttribute("data-resting", !entry.isIntersecting);
    },
    { rootMargin: "10% 0px" },
  );
  sections.forEach((section) => watcher.observe(section));

  // Sections are measured at full size first, so skipping them later never moves the page.
  let timer = 0;
  const measure = () => {
    root.removeAttribute("data-skip");
    clearTimeout(timer);
    timer = window.setTimeout(() => root.setAttribute("data-skip", ""), 600);
  };
  let width = window.innerWidth;
  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    measure();
  };
  const start = () =>
    document.documentElement.dataset["intro"] ? setTimeout(start, 300) : measure();
  start();
  window.addEventListener("resize", onResize);
  return () => {
    clearTimeout(timer);
    watcher.disconnect();
    window.removeEventListener("resize", onResize);
    root.removeAttribute("data-skip");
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
    wake();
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
