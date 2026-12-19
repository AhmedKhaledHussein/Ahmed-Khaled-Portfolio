import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { clamp, onFrame, useDevice } from "./engine";
import { Split } from "./reveal";

const tones = ["ivory", "signal", "teal", "amber"] as const;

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
    sourceUrl: project.sourceUrl,
    sourceOnly: project.sourceOnly === true,
    image: project.image.startsWith("http") ? project.image : project.image.replace(/\.\w+$/, ""),
  }));

  useEffect(() => {
    const host = deck.current;
    if (!host || reduced) return;
    const slots = [...host.children] as HTMLElement[];
    const parts = slots.map((slot) => ({
      face: slot.querySelector<HTMLElement>(".project"),
      shade: slot.querySelector<HTMLElement>(".project__shade"),
      shot: slot.querySelector<HTMLElement>(".project__shot"),
    }));
    const flow = language === "ar" ? -1 : 1;
    let last = "";
    const stop = onFrame(host, () => {
      const view = window.innerHeight;
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);
      const key = tops.map((top) => top.toFixed(1)).join();
      if (key === last) return;
      last = key;
      const height = slots[0]?.offsetHeight ?? 1;
      parts.forEach(({ face, shade, shot }, index) => {
        const own = tops[index] ?? 0;
        const next = tops[index + 1];
        // 0 while the card is clear, 1 once the next one fully covers it.
        const covered = wide && next !== undefined ? clamp(1 - (next - own) / (height + 24)) : 0;
        const travel = 0.5 - clamp((view - own) / (view + height));
        if (face) face.style.transform = `scale(${(1 - covered * 0.07).toFixed(4)})`;
        if (shade) shade.style.opacity = (covered * 0.5).toFixed(3);
        if (shot)
          shot.style.transform = `translate3d(${(flow * travel * 9).toFixed(2)}%,${(travel * 7).toFixed(2)}%,0)`;
      });
    });
    return () => {
      stop();
      for (const { face, shade, shot } of parts) {
        if (face) face.style.transform = "";
        if (shade) shade.style.opacity = "";
        if (shot) shot.style.transform = "";
      }
    };
  }, [reduced, wide, language]);

  // A light follows the pointer across the card. It is one layer that moves, never a repaint.
  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const light = event.currentTarget.querySelector<HTMLElement>(".project__light");
    if (!fine || !light) return;
    const box = event.currentTarget.getBoundingClientRect();
    light.style.transform = `translate3d(${(event.clientX - box.left).toFixed(0)}px,${(event.clientY - box.top).toFixed(0)}px,0)`;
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
              <i className="project__light" aria-hidden="true" />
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
                  {card.sourceOnly ? t.projects.source : t.projects.visit}
                  <span aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
                {card.sourceUrl && !card.sourceOnly && (
                  <a className="project__link project__link--source" href={card.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {t.projects.source}
                    <span aria-hidden="true"><ArrowUpRight /></span>
                  </a>
                )}
              </div>
              <div className="project__visual">
                <div className="project__shot">
                  <img
                    src={card.image.startsWith("http") ? card.image : `${card.image}-1500.webp`}
                    srcSet={card.image.startsWith("http") ? undefined : `${card.image}-800.webp 800w, ${card.image}-1500.webp 1500w`}
                    sizes="(max-width: 860px) 100vw, 64vw"
                    alt={card.title}
                    width={1500}
                    height={938}
                    decoding="async"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
              <i className="project__shade" aria-hidden="true" />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
