import { useState } from "react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { Split } from "./reveal";

export function MoreWork() {
  const { language, t } = useLanguage();
  const { moreWork } = getLocalizedContent(language);
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section className="more" id="work" aria-labelledby="work-title">
      <div className="more__head">
        <p className="eyebrow" data-reveal>
          {t.work.kicker}
        </p>
        <h2 className="title" id="work-title">
          <Split text={t.work.title} accent={1} />
        </h2>
      </div>
      <div className="more__list">
        {moreWork.map((item, index) => {
          const isOpen = open.includes(index);
          return (
            <div
              className="answer"
              data-open={isOpen || undefined}
              data-reveal
              key={item.no}
              style={{ "--d": `${index * 80}ms` } as React.CSSProperties}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`work-${index}`}
                  onClick={() =>
                    setOpen(isOpen ? open.filter((other) => other !== index) : [...open, index])
                  }
                >
                  <span>{item.title}</span>
                  <small>{item.kind}</small>
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="fold" id={`work-${index}`} inert={!isOpen}>
                <p>
                  {item.text}
                  <small>{item.meta}</small>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
