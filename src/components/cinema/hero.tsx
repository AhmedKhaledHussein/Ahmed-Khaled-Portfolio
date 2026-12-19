import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profilePortraitAlt, profilePortraitSet, profilePortraitSrc } from "@/config/portrait";
import { profile } from "@/data/site";
import { useLanguage } from "@/i18n/language";
import { clamp, damp, onFrame, useDevice } from "./engine";
import { Cta } from "./cta";
import { Signature } from "./signature";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/** A personal poster: the name stands on either side of the portrait and parts as you scroll. */
export function Hero() {
  const { language, t } = useLanguage();
  const { reduced, fine } = useDevice();
  const section = useRef<HTMLElement>(null);
  const [first = "", ...rest] = t.hero.name.split(" ");

  useEffect(() => {
    const node = section.current;
    if (!node || reduced) return;
    let goalX = 0;
    let goalY = 0;
    let x = 0;
    let y = 0;
    const point = (event: PointerEvent) => {
      goalX = event.clientX / window.innerWidth - 0.5;
      goalY = event.clientY / window.innerHeight - 0.5;
    };
    if (fine) window.addEventListener("pointermove", point, { passive: true });
    const person = node.querySelector<HTMLElement>(".hero__person");
    const words = [...node.querySelectorAll<HTMLElement>(".hero__word")];
    const lights = [...node.querySelectorAll<HTMLElement>(".hero__light i")];
    const flow = language === "ar" ? -1 : 1;
    let painted = "";
    const stop = onFrame(node, (dt) => {
      const scroll = clamp(window.scrollY / node.offsetHeight);
      x += (goalX - x) * damp(5, dt);
      y += (goalY - y) * damp(5, dt);
      const key = `${scroll.toFixed(4)}|${x.toFixed(3)}|${y.toFixed(3)}`;
      if (key === painted) return;
      painted = key;
      const view = window.innerHeight;
      if (person)
        person.style.transform = `translate3d(${(x * 22).toFixed(1)}px,${(y * 8 + scroll * view * 0.12).toFixed(1)}px,0) scale(${(1 + scroll * 0.06).toFixed(4)})`;
      for (const light of lights)
        light.style.transform = `translate3d(${(x * 70).toFixed(1)}px,${(y * 50).toFixed(1)}px,0)`;
      words.forEach((word, index) => {
        const side = index ? 1 : -1;
        const spread = flow * side * scroll * window.innerWidth * 0.16;
        word.style.transform = `translate3d(${(spread - x * 26).toFixed(1)}px,${(scroll * view * 0.18).toFixed(1)}px,0)`;
        word.style.opacity = clamp(1 - scroll * 1.1).toFixed(3);
      });
    });
    return () => {
      stop();
      window.removeEventListener("pointermove", point);
      for (const layer of [person, ...lights, ...words]) {
        if (!layer) continue;
        layer.style.transform = "";
        layer.style.opacity = "";
      }
    };
  }, [reduced, fine, language]);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" ref={section}>
      <div className="hero__light" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <p className="eyebrow hero__status hero__in" style={at(0)}>
        <span className="dot dot--live" />
        {t.hero.eyebrow}
      </p>
      <h1 className="hero__name" id="hero-title" aria-label={t.hero.name}>
        <span className="hero__word" aria-hidden="true" key={`${language}-first`}>
          <span>{first}</span>
        </span>
        <span className="hero__word" aria-hidden="true" key={`${language}-last`}>
          <em>{rest.join(" ")}</em>
        </span>
      </h1>
      <div className="hero__figure">
        <div className="hero__person">
          <span className="hero__ring" aria-hidden="true">
            <i />
            <i />
          </span>
          <img
            src={profilePortraitSrc}
            srcSet={profilePortraitSet}
            sizes="(max-width: 860px) min(100vw, 62svh), min(80svh, 48vw)"
            alt={language === "ar" ? "أحمد خالد حسين" : profilePortraitAlt}
            width={1200}
            height={1200}
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
          <Signature />
        </div>
      </div>
      <div className="hero__side hero__side--start hero__in" style={at(0.35)}>
        <p className="hero__role">{t.hero.role}</p>
        <p className="hero__intro">{t.hero.intro}</p>
      </div>
      <div className="hero__side hero__side--end hero__in" style={at(0.45)}>
        <Cta href="#projects" label={t.hero.primary} icon={<ArrowDown />} />
        <ul className="hero__links">
          <li>
            <a href="/Ahmed_Khaled_Hussain_CV.pdf" download="Ahmed-Khaled-Hussein-CV.pdf">
              <ArrowDown aria-hidden="true" />
              <span className="line">{t.hero.cv}</span>
            </a>
          </li>
          <li>
            <a href={profile.github.url} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              <span className="line">GitHub</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin.url} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              <span className="line">LinkedIn</span>
            </a>
          </li>
          <li>
            <a href="#contact">
              <ArrowUpRight aria-hidden="true" />
              <span className="line">{t.hero.secondary}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
