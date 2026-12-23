import { useEffect, useRef } from "react";
import { ArrowDown, ChartNoAxesCombined, CodeXml, PenTool, Sparkles } from "lucide-react";
import { StackLogos } from "@/components/sections/stack-logos";
import { useLanguage } from "@/i18n/language";
import { clamp, damp, onFrame, useDevice } from "./engine";
import { Cta } from "./cta";
import { Split } from "./reveal";

/** The four groups from the toolkit; each logo stands for a tool listed there. */
const sides = [
  {
    id: "builder",
    tone: "teal",
    Icon: CodeXml,
    tools: [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "OpenCV",
      "YOLO",
      "Node",
      "PostgreSQL",
      "GitHub",
    ],
  },
  {
    id: "design",
    tone: "amber",
    Icon: Sparkles,
    tools: ["Figma", "Tailwind", "Framer Motion", "GSAP", "Three.js", "Shadcn"],
  },
  {
    id: "graphics",
    tone: "signal",
    Icon: PenTool,
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    id: "growth",
    tone: "ivory",
    Icon: ChartNoAxesCombined,
    tools: ["SEO", "Meta Ads", "TikTok Ads", "Analytics"],
  },
] as const;

export function About() {
  const { language, t } = useLanguage();
  const { reduced, fine } = useDevice();
  const lead = useRef<HTMLParagraphElement>(null);

  // The statement lights up word by word as it crosses the screen.
  useEffect(() => {
    const node = lead.current;
    if (!node || reduced) return;
    const words = [...node.querySelectorAll<HTMLElement>("span[data-word]")];
    let shown = -1;
    const stop = onFrame(node, (dt) => {
      const view = window.innerHeight;
      const box = node.getBoundingClientRect();
      const goal = clamp((view * 0.86 - box.top) / (view * 0.36 + box.height));
      if (Math.abs(goal - shown) < 0.0005) return;
      shown = shown < 0 ? goal : shown + (goal - shown) * damp(8, dt);
      words.forEach((word, index) => {
        const opacity = (0.16 + 0.84 * clamp(shown * (words.length + 2) - index)).toFixed(2);
        if (word.style.opacity !== opacity) word.style.opacity = opacity;
      });
    });
    return () => {
      stop();
      words.forEach((word) => (word.style.opacity = ""));
    };
  }, [reduced, language]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const light = event.currentTarget.querySelector<HTMLElement>(".side__light");
    if (!fine || !light) return;
    const box = event.currentTarget.getBoundingClientRect();
    light.style.transform = `translate3d(${(event.clientX - box.left - box.width / 2).toFixed(0)}px,${(event.clientY - box.top).toFixed(0)}px,0)`;
  };

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__top">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {t.about.kicker}
          </p>
          <h2 className="title title--large" id="about-title">
            <Split text={t.about.title} accent={1} />
          </h2>
        </div>
        <p className="about__lead" ref={lead} key={language}>
          <span className="sr-only">{t.about.lead}</span>
          <span aria-hidden="true">
            {t.about.lead.split(" ").map((word, index) => (
              <span key={index}>
                <span data-word="">{word}</span>{" "}
              </span>
            ))}
          </span>
        </p>
      </div>
      <div className="about__grid">
        <div className="about__bio" data-reveal>
          <p>{t.about.bodyOne}</p>
          <p>{t.about.bodyTwo}</p>
          <Cta
            href="/Ahmed_Khaled_Hussain_CV.pdf"
            download="Ahmed-Khaled-Hussein-CV.pdf"
            label={t.hero.cv}
            icon={<ArrowDown />}
          />
        </div>
        <ul className="sides">
          {sides.map(({ id, tone, Icon, tools }, index) => (
            <li
              key={id}
              data-tone={tone}
              data-reveal
              style={{ "--d": `${index * 80}ms` } as React.CSSProperties}
            >
              <div className="side" onPointerMove={onPointerMove}>
                <i className="side__light" aria-hidden="true" />
                <Icon aria-hidden="true" />
                <h3>{t.stack[id]}</h3>
                <div className="side__logos">
                  {tools.map((tool) => (
                    <StackLogos name={tool} key={tool} />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
