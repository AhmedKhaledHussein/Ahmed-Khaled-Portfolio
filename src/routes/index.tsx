import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { About } from "@/components/cinema/about";
import { Band } from "@/components/cinema/band";
import { Certificates } from "@/components/cinema/certificates";
import { Contact } from "@/components/cinema/contact";
import {
  restOffscreen,
  scrollToId,
  startSmoothScroll,
  useDevice,
} from "@/components/cinema/engine";
import { Finale } from "@/components/cinema/finale";
import { Footer } from "@/components/cinema/footer";
import { Hero } from "@/components/cinema/hero";
import { Journey } from "@/components/cinema/journey";
import { MoreWork } from "@/components/cinema/more-work";
import { Nav } from "@/components/cinema/nav";
import { Projects } from "@/components/cinema/projects";
import { useReveals } from "@/components/cinema/reveal";
import { ServicesIndex } from "@/components/cinema/services-index";
import { SEO, getIdentitySchema, seoUrl } from "@/config/seo";
import { LanguageProvider, useLanguage } from "@/i18n/language";
import { useImageProtection } from "@/hooks/use-image-protection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO.title },
      { name: "description", content: SEO.description },
      { name: "author", content: "Ahmed Khaled Hussein" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: SEO.title },
      { property: "og:description", content: SEO.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: seoUrl() },
      { property: "og:site_name", content: "Ahmed Khaled Hussein" },
      { property: "og:locale", content: "ar_EG" },
      { property: "og:image", content: seoUrl(SEO.imagePath) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Ahmed Khaled Hussein — official portrait" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO.title },
      { name: "twitter:description", content: SEO.description },
      { name: "twitter:image", content: seoUrl(SEO.imagePath) },
    ],
    links: [{ rel: "canonical", href: seoUrl() }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(getIdentitySchema()) }],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}

function Portfolio() {
  const { language } = useLanguage();
  const { reduced } = useDevice();
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  useImageProtection();
  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced]);
  // The other language has other heights, so sections are measured again after a switch.
  useEffect(() => (root.current ? restOffscreen(root.current) : undefined), [language]);

  // Every in-page link shares one eased scroll.
  const onClick = (event: React.MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute("href")?.slice(1);
    if (!id || id === "main") return;
    // Wait a frame so a closing mobile menu has released the scroll lock.
    event.preventDefault();
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <div className="cinema" data-language={language} ref={root} onClick={onClick}>
      <a className="skip-link" href="#main">
        {language === "ar" ? "تخطي إلى المحتوى" : "Skip to content"}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Band />
        <ServicesIndex />
        <Journey />
        <Finale />
        <MoreWork />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
