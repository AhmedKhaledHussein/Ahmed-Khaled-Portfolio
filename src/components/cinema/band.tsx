import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/language";
import { clamp, damp, onFrame, useDevice } from "./engine";

/** Two rows of oversized type that travel with the scroll and lean with its speed. */
export function Band() {
  const { language, t } = useLanguage();
  const { reduced } = useDevice();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const rows = [...node.querySelectorAll<HTMLElement>(".band__row")];
    let widths = rows.map((row) => (row.firstElementChild as HTMLElement).offsetWidth);
    let lastScroll = window.scrollY;
    let skew = 0;
    let painted = NaN;
    const paint = () => {
      const base = (window.innerHeight - node.getBoundingClientRect().top) * 0.55;
      rows.forEach((row, index) => {
        const width = widths[index] || 1;
        const x = (Math.max(0, base) + index * 200) % width;
        const forward = index % 2 === 1;
        row.style.transform = `translate3d(${(forward ? x - width : -x).toFixed(1)}px,0,0) skewX(${(skew * (forward ? -1 : 1)).toFixed(2)}deg)`;
      });
    };
    paint();
    const resize = new ResizeObserver(() => {
      widths = rows.map((row) => (row.firstElementChild as HTMLElement).offsetWidth);
      paint();
    });
    rows.forEach((row) => resize.observe(row));
    const stop = reduced
      ? () => {}
      : onFrame(node, (dt) => {
          const scroll = window.scrollY;
          const speed = dt ? (scroll - lastScroll) / dt : 0;
          lastScroll = scroll;
          skew += (clamp(speed / 260, -9, 9) - skew) * damp(7, dt);
          const key = scroll + Math.round(skew * 100) / 100;
          if (key === painted) return;
          painted = key;
          const box = node.getBoundingClientRect();
          if (box.bottom > 0 && box.top < window.innerHeight) paint();
        });
    return () => {
      stop();
      resize.disconnect();
    };
  }, [language, reduced]);

  const row = (words: readonly string[], highlight: number, tone: string) =>
    // One full strip, then its first words again to fill the screen while it wraps around.
    [words, words.slice(0, 2)].map((part, half) => (
      <span className="band__half" key={half}>
        {part.map((word, index) => (
          <span className="band__item" key={word}>
            <b data-tone={index === highlight ? tone : undefined}>{word}</b>
            <i />
          </span>
        ))}
      </span>
    ));

  return (
    <section className="band" aria-hidden="true" dir="ltr" ref={section}>
      <div className="band__row">{row(t.marquee, 1, "amber")}</div>
      <div className="band__row">{row([...t.marquee].reverse(), 5, "teal")}</div>
    </section>
  );
}
