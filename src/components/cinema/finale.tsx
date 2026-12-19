import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { clamp, damp, onFrame, useDevice } from "./engine";
import { Cta } from "./cta";

/** "Open." climbs out of its mask letter by letter with the scroll; the learning log follows. */
export function Finale() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { gitlog } = getLocalizedContent(language);
  const { reduced } = useDevice();
  const word = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const node = word.current;
    if (!node || reduced) return;
    const letters = [...node.querySelectorAll<HTMLElement>(".open__letter > span")];
    let shown = -1;
    const stop = onFrame(node, (dt) => {
      const view = window.innerHeight;
      const goal = clamp((view * 0.92 - node.getBoundingClientRect().top) / (view * 0.52));
      if (Math.abs(goal - shown) < 0.0002) return;
      shown = shown < 0 ? goal : shown + (goal - shown) * damp(8, dt);
      const total = 1 + (letters.length - 1) * 0.24;
      letters.forEach((letter, index) => {
        const k = clamp(shown * total - index * 0.24);
        letter.style.transform = `translate3d(0,${((1 - k) * 112).toFixed(2)}%,0)`;
      });
    });
    return () => {
      stop();
      letters.forEach((letter) => (letter.style.transform = ""));
    };
  }, [reduced, language]);

  return (
    <section className="finale" id="open" aria-labelledby="open-title">
      <div className="open">
        <h2 className="open__word" id="open-title" aria-label={copy.openLabel} ref={word}>
          {[...copy.openWord, "."].map((part, index) => (
            <span
              className={part === "." ? "open__letter open__letter--dot" : "open__letter"}
              aria-hidden="true"
              key={`${language}-${index}`}
            >
              <span>{part === "." ? <i /> : part}</span>
            </span>
          ))}
        </h2>
        <div className="open__side">
          <p className="open__lede" data-reveal>
            {t.footer.note}
          </p>
          <div data-reveal>
            <Cta href="#contact" label={copy.openCta} icon={<ArrowUpRight />} large />
          </div>
          <p className="fine" data-reveal>
            {t.hero.eyebrow}
          </p>
        </div>
      </div>
      <div className="log">
        <div className="log__head" data-reveal>
          <p className="eyebrow">{copy.log}</p>
          <p className="log__year">{gitlog[gitlog.length - 1]?.year}</p>
          <p className="fine">{t.timeline.history}</p>
        </div>
        <ol>
          {gitlog.map((entry, index) => (
            <li
              key={entry.year}
              data-reveal
              style={{ "--d": `${index * 80}ms` } as React.CSSProperties}
            >
              <time>{entry.year}</time>
              {entry.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
