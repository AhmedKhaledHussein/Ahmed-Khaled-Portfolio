import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { clamp, onFrame, useDevice } from "./engine";
import { Split } from "./reveal";

const tones = ["signal", "teal", "amber"] as const;

/** Case-study cards that pin and stack: each new project slides over the one before it. */
export function Projects() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { projects } = getLocalizedContent(language);
  const { reduced, wide, fine } = useDevice();
  const deck = useRef<HTMLOListElement>(null);

  const cards = projects.map((project, index) => ({
    title: project.title,
    body: project.description,
    kind: copy.kinds[index],
    stack: project.technologies,
    url: project.websiteUrl,
    image: project.image.replace(/\.png$/, "-1600.jpg"),
  }));

  useEffect(() => {
    const host = deck.current;
    if (!host || reduced) return;
    const slots = [...host.children] as HTMLElement[];
    const faces = slots.map((slot) => slot.querySelector<HTMLElement>(".project"));
    let last = "";
    const stop = onFrame(() => {
      const view = window.innerHeight;
      const box = host.getBoundingClientRect();
      if (box.bottom < -50 || box.top > view + 50) return;
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);
      const key = tops.map((top) => top.toFixed(1)).join();
      if (key === last) return;
      last = key;
      faces.forEach((face, index) => {
        if (!face) return;
        const height = slots[index]?.offsetHeight ?? 1;
        const own = tops[index] ?? 0;
        const next = tops[index + 1];
        // 0 while the card is clear, 1 once the next one fully covers it.
        const covered = wide && next !== undefined ? clamp(1 - (next - own) / (height + 24)) : 0;
        face.style.setProperty("--covered", covered.toFixed(4));
        face.style.setProperty("--travel", clamp((view - own) / (view + height)).toFixed(4));
      });
    });
    return () => {
      stop();
      faces.forEach((face) => {
        face?.style.removeProperty("--covered");
        face?.style.removeProperty("--travel");
      });
    };
  }, [reduced, wide, language]);

  // A light follows the pointer across the card.
  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!fine) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <header className="projects__head">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {t.projects.kicker}
          </p>
          <h2 className="title title--large" id="projects-title">
            <Split text={t.projects.title} />
          </h2>
        </div>
        <p className="projects__intro" data-reveal>
          {t.projects.intro}
        </p>
      </header>
      <ol className="deck" ref={deck}>
        {cards.map((card, index) => (
          <li key={index} style={{ "--i": index } as CSSProperties}>
            <article className="project" data-tone={tones[index]} onPointerMove={onPointerMove}>
              <div className="project__text">
                <p className="project__meta">
                  <span>
                    0{index + 1}
                    <i>/0{cards.length}</i>
                  </span>
                  {card.kind}
                </p>
                <h3 className="project__title">{card.title}</h3>
                <p className="project__body">{card.body}</p>
                <ul className="chips">
                  {card.stack.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <a
                  className="project__link"
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.projects.visit}: ${card.title}`}
                >
                  {t.projects.visit}
                  <span aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
              <div className="project__visual">
                <div className="project__shot">
                  <img
                    src={card.image}
                    alt={card.title}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
