import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Languages, Menu, MonitorSmartphone, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { ensureFonts } from "@/lib/boot";
import { lockScroll } from "./engine";
import { Logo } from "./logo";
import { PreferenceMenu } from "./preference-menu";

const ids = ["projects", "about", "services", "timeline", "work", "awards"] as const;

export function Nav() {
  const { language, choice: languageChoice, setChoice: setLanguage, t } = useLanguage();
  const { theme, choice: themeChoice, setChoice: setTheme } = useTheme();
  const copy = getCinemaCopy(language).preferences;
  const bar = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const arabic = language === "ar";

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The pill closes in on its content: the centred links plus equal room for the wider side.
  useEffect(() => {
    const node = bar.current;
    if (!node) return;
    const width = (selector: string) => node.querySelector<HTMLElement>(selector)?.offsetWidth ?? 0;
    const fit = () => {
      const links = width(".nav__links");
      const side = Math.max(width(".nav__brand") + 12, width(".nav__actions") + 8) + 22;
      const squeeze = links ? Math.max(0, (node.offsetWidth - links - side * 2) / 2) : 0;
      node.style.setProperty("--squeeze", `${squeeze}px`);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    node.querySelectorAll(".nav__links, .nav__actions").forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav" data-compact={compact || open || undefined} ref={bar}>
      <i className="nav__plate" />
      <a
        className="nav__brand"
        href="#top"
        aria-label={arabic ? "أحمد خالد — العودة إلى البداية" : "Ahmed Khaled — back to top"}
      >
        <Logo />
        <b>{arabic ? "أحمد خالد" : "Ahmed Khaled"}</b>
      </a>
      <nav className="nav__links" aria-label={t.nav.primary}>
        {ids.map((id) => (
          <a key={id} href={`#${id}`}>
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <div className="nav__actions">
        <PreferenceMenu
          label={copy.language}
          icon={<Languages aria-hidden="true" />}
          value={languageChoice}
          onChange={setLanguage}
          onOpen={() => void ensureFonts(arabic ? "en" : "ar")}
          options={[
            {
              value: "device",
              label: copy.device,
              hint: languageChoice === "device" ? (arabic ? "العربية" : "English") : undefined,
              icon: <MonitorSmartphone aria-hidden="true" />,
            },
            { value: "ar", label: "العربية", lang: "ar", icon: <i aria-hidden="true">ع</i> },
            { value: "en", label: "English", lang: "en", icon: <i aria-hidden="true">A</i> },
          ]}
        />
        <PreferenceMenu
          label={copy.theme}
          icon={theme === "dark" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
          value={themeChoice}
          onChange={setTheme}
          options={[
            {
              value: "device",
              label: copy.device,
              hint: themeChoice === "device" ? copy[theme] : undefined,
              icon: <MonitorSmartphone aria-hidden="true" />,
            },
            { value: "light", label: copy.light, icon: <Sun aria-hidden="true" /> },
            { value: "dark", label: copy.dark, icon: <Moon aria-hidden="true" /> },
          ]}
        />
        <a className="nav__cta" href="#contact">
          {t.nav.hire}
          <ArrowUpRight aria-hidden="true" />
        </a>
        <button
          type="button"
          className="nav__icon nav__toggle"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        className="nav__sheet"
        id="mobile-navigation"
        aria-label={t.nav.mobile}
        data-open={open || undefined}
        inert={!open}
      >
        {[...ids, "contact" as const].map((id, index) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            style={{ "--i": index } as React.CSSProperties}
          >
            <small>0{index + 1}</small>
            {t.nav[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
