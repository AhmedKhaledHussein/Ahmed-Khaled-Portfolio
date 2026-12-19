import { useEffect, type RefObject } from "react";

const TARGETS = "[data-reveal], [data-split='auto'], [data-row]";

/** Marks elements as they scroll into view. New nodes (language switch) are picked up too. */
export function useReveals(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current;
    const html = document.documentElement;
    if (!host) return;
    if (!("IntersectionObserver" in window)) {
      html.dataset["boot"] = "expired";
      return;
    }
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset["in"] = "";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const collect = () => {
      host.querySelectorAll(TARGETS).forEach((node) => {
        if (seen.has(node)) return;
        seen.add(node);
        observer.observe(node);
      });
    };
    collect();
    html.dataset["boot"] = "ready";
    const mutations = new MutationObserver(collect);
    mutations.observe(host, { childList: true, subtree: true });
    // Anything that takes focus has to be visible straight away.
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const hidden = event.target.closest<HTMLElement>("[data-reveal]");
      if (hidden) hidden.dataset["in"] = "";
    };
    host.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      host.removeEventListener("focusin", onFocus);
    };
  }, [root]);
}

/**
 * Heading whose words rise out of a mask one after another.
 * The last `accent` words are set in the accent face (Instrument Serif in English).
 */
export function Split({ text, accent = 0 }: { text: string; accent?: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className="split" data-split="auto" key={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="split__mask">
              <span className="split__word" style={{ "--i": index } as React.CSSProperties}>
                {words.length > accent && index >= words.length - accent ? <em>{word}</em> : word}
              </span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
