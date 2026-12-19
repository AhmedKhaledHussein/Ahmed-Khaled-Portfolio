import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { getLocalizedContent, useLanguage } from "@/i18n/language";
import { clamp, lockScroll, useDevice } from "./engine";
import { Split } from "./reveal";

const previewOf = (image: string) =>
  image.replace("/certificates/", "/certificates/preview/").replace(/\.\w+$/, ".jpg");

export function Certificates() {
  const { language, t } = useLanguage();
  const { certificates } = getLocalizedContent(language);
  const { fine } = useDevice();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null;
  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (step: number) =>
      setActive((current) =>
        current === null ? current : (current + step + certificates.length) % certificates.length,
      ),
    [certificates.length],
  );

  // The preview trails the pointer and tilts with its sideways speed.
  useEffect(() => {
    const host = list.current;
    const card = float.current;
    if (!host || !card || !fine) return;
    const ease = reduce ? 1 : 0.13;
    let x = 0;
    let y = 0;
    let goalX = 0;
    let goalY = 0;
    let tilt = 0;
    let raf = 0;
    let placed = false;
    const step = () => {
      const before = x;
      x += (goalX - x) * ease;
      y += (goalY - y) * ease;
      tilt += (clamp((x - before) * 0.5, -9, 9) - tilt) * 0.12;
      card.style.transform = `translate3d(${(x - card.offsetWidth / 2).toFixed(1)}px,${(y - card.offsetHeight / 2).toFixed(1)}px,0) rotate(${reduce ? 0 : tilt.toFixed(2)}deg)`;
      const moving =
        Math.abs(goalX - x) > 0.3 || Math.abs(goalY - y) > 0.3 || Math.abs(tilt) > 0.05;
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const follow = (event: PointerEvent) => {
      goalX = event.clientX;
      goalY = event.clientY;
      if (!placed) {
        x = goalX;
        y = goalY;
        placed = true;
      }
      card.dataset["show"] = "";
      if (!raf) raf = requestAnimationFrame(step);
    };
    const leave = () => {
      delete card.dataset["show"];
    };
    host.addEventListener("pointermove", follow);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", follow);
      host.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduce]);

  useEffect(() => {
    if (!isOpen) return;
    const unlock = lockScroll();
    const before = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(language === "ar" ? 1 : -1);
      if (event.key === "ArrowRight") move(language === "ar" ? -1 : 1);
      if (event.key === "Tab") {
        // Keep keyboard focus on the three dialog controls.
        const buttons = [...document.querySelectorAll<HTMLElement>(".viewer button")];
        const at = buttons.indexOf(document.activeElement as HTMLElement);
        event.preventDefault();
        buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
      before?.focus({ preventScroll: true });
    };
  }, [isOpen, close, language, move]);

  const certificate = active === null ? null : certificates[active];
  return (
    <section className="certificates" id="awards" aria-labelledby="awards-title">
      <header className="certificates__head">
        <p className="eyebrow" data-reveal>
          {t.awards.kicker}
        </p>
        <h2 className="title title--small" id="awards-title">
          <Split text={t.awards.title} accent={1} />
        </h2>
      </header>
      <ul ref={list}>
        {certificates.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              className="certificate"
              aria-label={`${t.awards.view}: ${item.title}`}
              onClick={() => setActive(index)}
              onPointerEnter={() => setHovered(index)}
            >
              <span className="certificate__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="certificate__title">{item.title}</span>
              <span className="certificate__org">{item.org}</span>
              <span className="certificate__arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
              <img src={previewOf(item.image)} alt="" loading="lazy" draggable={false} />
            </button>
          </li>
        ))}
      </ul>
      <div className="float" ref={float} aria-hidden="true">
        <div>
          {certificates.map((item, index) => (
            <img
              key={item.id}
              src={previewOf(item.image)}
              alt=""
              loading="lazy"
              data-on={hovered === index || undefined}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {certificate ? (
          <motion.div
            className="viewer"
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? {} : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={close}
            dir="ltr"
          >
            <button
              className="viewer__close"
              type="button"
              ref={closeButton}
              aria-label={t.awards.close}
              onClick={close}
            >
              <X aria-hidden="true" />
            </button>
            <button
              className="viewer__side"
              type="button"
              aria-label={language === "ar" ? t.awards.next : t.awards.previous}
              onClick={(event) => {
                event.stopPropagation();
                move(language === "ar" ? 1 : -1);
              }}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <motion.figure
              key={certificate.id}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={certificate.image} alt={certificate.title} draggable={false} />
              <figcaption dir="auto">
                <strong>{certificate.title}</strong>
                <span>{certificate.org}</span>
              </figcaption>
            </motion.figure>
            <button
              className="viewer__side"
              type="button"
              aria-label={language === "ar" ? t.awards.previous : t.awards.next}
              onClick={(event) => {
                event.stopPropagation();
                move(language === "ar" ? -1 : 1);
              }}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
