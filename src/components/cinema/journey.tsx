import { useEffect, useRef, useState } from "react";
import { StackLogos } from "@/components/sections/stack-logos";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { clamp, damp, lerp, onFrame, useDevice } from "./engine";
import { Logo } from "./logo";
import { Split } from "./reveal";

const groups = ["builder", "design", "growth", "graphics"] as const;

function ExperiencePanel() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { experience } = getLocalizedContent(language);
  const [open, setOpen] = useState(0);
  return (
    <figure className="panel panel--main">
      <div className="panel__glass">
        <header className="panel__bar">
          <Logo />
          <b>{copy.panelExperience}</b>
          <span className="panel__status">
            <i />
            {copy.panelReady}
          </span>
        </header>
        {experience.map((item, index) => (
          <section className="job" data-open={open === index || undefined} key={item.title}>
            <h3>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`job-${index}`}
                onClick={() => setOpen(open === index ? -1 : index)}
              >
                <i
                  className="job__light"
                  data-tone={(["teal", "amber", "signal"] as const)[index]}
                />
                <span>
                  <b>{item.title}</b>
                  <small>{item.org.replace(/^@ /, "")}</small>
                </span>
                <time>{item.period}</time>
              </button>
            </h3>
            <div className="fold" id={`job-${index}`} inert={open !== index}>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <figcaption>{t.timeline.experience}</figcaption>
    </figure>
  );
}

function ToolkitPanel() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { stacks } = getLocalizedContent(language);
  const [group, setGroup] = useState<(typeof groups)[number]>("builder");
  const move = (step: number) => {
    const next = groups[(groups.indexOf(group) + step + groups.length) % groups.length];
    if (!next) return;
    setGroup(next);
    document.getElementById(`tab-${next}`)?.focus();
  };
  return (
    <figure className="panel panel--side" id="stack">
      <div className="panel__glass">
        <header className="panel__bar">
          <b>{copy.panelToolkit}</b>
          <small>
            {Object.values(stacks).reduce((total, stack) => total + stack.items.length, 0)}
          </small>
        </header>
        <div className="panel__tabs" role="tablist" aria-label={t.stack.title}>
          {groups.map((id) => (
            <button
              key={id}
              id={`tab-${id}`}
              type="button"
              role="tab"
              aria-selected={group === id}
              aria-controls="toolkit-list"
              tabIndex={group === id ? 0 : -1}
              onClick={() => setGroup(id)}
              onKeyDown={(event) => {
                const forward = language === "ar" ? "ArrowLeft" : "ArrowRight";
                const back = language === "ar" ? "ArrowRight" : "ArrowLeft";
                if (event.key === forward) move(1);
                if (event.key === back) move(-1);
              }}
            >
              {t.stack[id]}
            </button>
          ))}
        </div>
        <ul
          className="tools"
          id="toolkit-list"
          role="tabpanel"
          aria-labelledby={`tab-${group}`}
          key={group}
        >
          {stacks[group].items.map((tool, index) => (
            <li key={tool.name} style={{ "--i": index } as React.CSSProperties}>
              <StackLogos name={tool.name} />
              <b>{tool.name}</b>
              <span>{tool.level}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>{t.stack.kicker}</figcaption>
    </figure>
  );
}

export function Journey() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const { reduced, wide } = useDevice();
  const section = useRef<HTMLElement>(null);

  // The two panels and the light behind them rise at different depths.
  useEffect(() => {
    const node = section.current;
    if (!node || reduced || !wide) return;
    const main = node.querySelector<HTMLElement>(".panel--main");
    const side = node.querySelector<HTMLElement>(".panel--side");
    const lights = [...node.querySelectorAll<HTMLElement>(".journey__air i")];
    let shown = -1;
    const stop = onFrame(node, (dt) => {
      const box = node.getBoundingClientRect();
      const goal = clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
      if (Math.abs(goal - shown) < 0.0001) return;
      shown = shown < 0 ? goal : shown + (goal - shown) * damp(8, dt);
      if (main) main.style.transform = `translate3d(0,${lerp(180, -90, shown).toFixed(1)}px,0)`;
      if (side)
        side.style.transform = `translate3d(0,${lerp(300, 30, shown).toFixed(1)}px,0) scale(.96) rotate(${lerp(-2, -1, shown).toFixed(2)}deg)`;
      lights.forEach((light, index) => {
        light.style.transform = `translate3d(0,${(index ? lerp(60, -100, shown) : lerp(-80, 120, shown)).toFixed(1)}px,0)`;
      });
    });
    return () => {
      stop();
      for (const item of [main, side, ...lights]) if (item) item.style.transform = "";
    };
  }, [reduced, wide]);

  return (
    <section className="journey" id="timeline" aria-labelledby="journey-title" ref={section}>
      <div className="journey__air" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="journey__copy">
        <p className="eyebrow" data-reveal>
          {t.timeline.kicker}
        </p>
        <h2 className="title" id="journey-title">
          <Split text={t.timeline.title} accent={1} />
        </h2>
        <p className="journey__lede" data-reveal>
          {t.stack.intro}
        </p>
        <dl className="notes" data-reveal>
          <div>
            <dt>{copy.notes.study}</dt>
            <dd>{t.about.university}</dd>
          </div>
          <div>
            <dt>{copy.notes.place}</dt>
            <dd>{t.about.location}</dd>
          </div>
          <div>
            <dt>{copy.notes.focus}</dt>
            <dd>{t.about.focus}</dd>
          </div>
        </dl>
      </div>
      <div className="journey__panels">
        <ExperiencePanel />
        <ToolkitPanel />
      </div>
    </section>
  );
}
