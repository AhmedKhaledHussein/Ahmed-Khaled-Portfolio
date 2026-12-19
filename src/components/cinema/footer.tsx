import { useEffect, useRef } from "react";
import { profile } from "@/data/site";
import { useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { clamp, damp, onFrame, useDevice } from "./engine";
import { Logo } from "./logo";

const sections = [
  "projects",
  "about",
  "services",
  "timeline",
  "work",
  "awards",
  "contact",
] as const;

export function Footer() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { reduced } = useDevice();
  const footer = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = footer.current;
    const word = mark.current;
    if (!node || !word || reduced) return;
    let shown = -1;
    const stop = onFrame(node, (dt) => {
      const box = node.getBoundingClientRect();
      const goal = clamp((window.innerHeight - box.top) / box.height);
      if (Math.abs(goal - shown) < 0.0002) return;
      shown = shown < 0 ? goal : shown + (goal - shown) * damp(8, dt);
      word.style.transform = `translate3d(0,${((1 - shown) * 38).toFixed(2)}%,0)`;
    });
    return () => {
      stop();
      word.style.transform = "";
    };
  }, [reduced]);

  const elsewhere = [
    ["GitHub", profile.github.url],
    ["LinkedIn", profile.linkedin.url],
    ["Instagram", profile.instagram.url],
    ["Facebook", profile.facebook.url],
  ] as const;

  return (
    <footer className="footer" ref={footer}>
      <div className="footer__grid">
        <div className="footer__brand" data-reveal>
          <Logo />
          <p>
            <b>Ahmed Khaled Hussein</b>
            <span>{t.footer.note}</span>
          </p>
        </div>
        <nav data-reveal aria-label={copy.footerSections}>
          <p className="eyebrow">{copy.footerSections}</p>
          {sections.map((id) => (
            <a className="line" href={`#${id}`} key={id}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <nav data-reveal aria-label={copy.footerElsewhere}>
          <p className="eyebrow">{copy.footerElsewhere}</p>
          {elsewhere.map(([name, url]) => (
            <a className="line" href={url} target="_blank" rel="noreferrer" key={name}>
              {name}
            </a>
          ))}
          <a className="line" href={`mailto:${profile.email}`} aria-label={copy.emailAria}>
            {t.contact.channels.email}
          </a>
        </nav>
      </div>
      <div className="footer__legal">
        <span>
          © {new Date().getFullYear()} Ahmed Khaled Hussein · {t.footer.copyright}
        </span>
        <a className="line" href="#top">
          {t.footer.top}
        </a>
      </div>
      <div className="footer__mark" aria-hidden="true">
        <div ref={mark}>{copy.wordmark}</div>
      </div>
    </footer>
  );
}
