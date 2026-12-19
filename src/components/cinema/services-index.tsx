import { useEffect, useRef, useState, type ReactNode } from "react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { useDevice } from "./engine";
import { Split } from "./reveal";

const tones = ["teal", "amber", "ivory", "teal", "amber", "signal"] as const;

/** One small looping illustration per service; each plays only while its row is active. */
const demos: ReactNode[] = [
  <div className="demo demo--ai" key="ai">
    <i className="demo__frame" />
    <i className="demo__subject" />
    <i className="demo__box" />
    <i className="demo__scan" />
  </div>,
  <div className="demo demo--stack" key="stack">
    <i>UI</i>
    <i>API</i>
    <i>DB</i>
    <b />
  </div>,
  <div className="demo demo--web" key="web">
    <div>
      <i />
      <i />
      <i />
      <i />
    </div>
  </div>,
  <div className="demo demo--ui" key="ui">
    <i className="demo__switch" />
    <i className="demo__slider" />
    <svg viewBox="0 0 18 22" aria-hidden="true">
      <path d="M2 1.5v16l4.2-3.8 2.8 6.3 2.8-1.2-2.8-6.2h5.6z" />
    </svg>
  </div>,
  <div className="demo demo--pen" key="pen">
    <svg viewBox="0 0 180 90" aria-hidden="true">
      <path className="demo__guide" d="M22 70 60 14M158 70 120 14" />
      <path className="demo__curve" pathLength="1" d="M22 70C60 14 120 14 158 70" />
      <circle cx="60" cy="14" r="3" />
      <circle cx="120" cy="14" r="3" />
      <path className="demo__node" d="M18 66h8v8h-8zM154 66h8v8h-8z" />
    </svg>
  </div>,
  <div className="demo demo--growth" key="growth">
    <i />
    <i />
    <i />
    <i />
    <i />
    <i />
    <i />
  </div>,
];

export function ServicesIndex() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { services, stacks } = getLocalizedContent(language);
  const { fine } = useDevice();
  const list = useRef<HTMLOListElement>(null);
  const [scrolled, setScrolled] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  const active = pointed ?? scrolled;

  // Without a pointer on the list, the row crossing the middle of the screen is the active one.
  useEffect(() => {
    if (!list.current) return;
    const rows = [...list.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setScrolled(rows.indexOf(entry.target));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <header className="section-head">
        <p className="eyebrow" data-reveal>
          {t.services.kicker}
        </p>
        <div>
          <h2 className="title" id="services-title">
            <Split text={t.services.title} accent={1} />
          </h2>
          <p className="section-head__intro" data-reveal>
            {t.services.intro}
          </p>
        </div>
      </header>
      <ol className="index" ref={list} onPointerLeave={() => setPointed(null)}>
        {services.map((service, index) => (
          <li
            key={service.no}
            className="index__row"
            data-row
            data-tone={tones[index]}
            data-active={active === index || undefined}
            onPointerEnter={fine ? () => setPointed(index) : undefined}
          >
            <span className="index__number">{service.no}</span>
            <h3 className="index__title">{service.title}</h3>
            <div className="index__text">
              <p>{service.body}</p>
              <p className="index__points">{service.points.join(" · ")}</p>
            </div>
            <div className="index__demo" aria-hidden="true">
              {demos[index]}
            </div>
          </li>
        ))}
      </ol>
      <p className="also" data-reveal>
        <span>{copy.alsoLabel}</span>
        {stacks.builder.items.slice(0, 6).map((tool) => (
          <b key={tool.name}>{tool.name}</b>
        ))}
      </p>
    </section>
  );
}
