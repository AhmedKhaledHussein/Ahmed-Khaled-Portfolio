import { useEffect, useRef } from "react";
import { LOGO_A, LOGO_K, LOGO_VIEWBOX } from "./logo";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Opening sequence: the mark is drawn in outline, fills in, then flies to its place in the
 * navigation while the two halves of the screen part along its own diagonal.
 * The head script arms it (html[data-intro]), so without JavaScript it never covers the page.
 */
export function Intro() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const node = host.current;
    const mark = node?.querySelector<SVGSVGElement>(".intro__mark");
    if (!node || !mark || html.dataset["intro"] !== "play") return;
    let cancelled = false;
    // Lay the page out now, behind the curtain, so its fonts are requested before we wait for them.
    html.removeAttribute("data-held");
    void document.body.offsetHeight;
    // A link to a section was resolved against stand-in heights, so aim again at the real place.
    if (window.location.hash) {
      const section = document.getElementById(window.location.hash.slice(1));
      if (section) window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY);
    }

    const open = async () => {
      const drawn = mark.getAnimations({ subtree: true }).map((animation) => animation.finished);
      const portrait = document.querySelector<HTMLImageElement>(".hero__person img");
      // The curtain also hides loading: it opens once the type and portrait are ready, or after 2s.
      const ready = Promise.all([document.fonts?.ready, portrait?.decode().catch(() => undefined)]);
      await Promise.allSettled(drawn);
      await Promise.race([ready, wait(2000)]);
      if (cancelled) return;

      const target = document.querySelector(".nav__brand .ak")?.getBoundingClientRect();
      const from = mark.getBoundingClientRect();
      html.dataset["intro"] = "open";
      const flight = target?.width
        ? mark.animate(
            [
              { transform: "none" },
              {
                transform: `translate(${target.left - from.left}px, ${target.top - from.top}px) scale(${target.width / from.width})`,
              },
            ],
            { duration: 1000, easing: "cubic-bezier(.65,0,.2,1)", fill: "forwards" },
          )
        : mark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
      await Promise.race([flight.finished.catch(() => undefined), wait(1400)]);
      if (!cancelled) delete html.dataset["intro"];
    };
    void open();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="intro" ref={host} aria-hidden="true">
      <i className="intro__half" />
      <i className="intro__half" />
      <svg className="intro__mark" viewBox={LOGO_VIEWBOX}>
        <path className="intro__fill" d={LOGO_A} fill="currentColor" />
        {LOGO_K.map((path) => (
          <path className="intro__fill" d={path} fill="var(--signal)" key={path} />
        ))}
        {[LOGO_A, ...LOGO_K].map((path) => (
          <path className="intro__line" d={path} pathLength="1" key={path} />
        ))}
      </svg>
    </div>
  );
}
