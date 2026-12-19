import { THEME_STORAGE_KEY, type ThemeChoice, type ThemeName } from "@/config/theme";

const LIGHT = "(prefers-color-scheme: light)";

export function isTheme(value: unknown): value is ThemeName {
  return value === "dark" || value === "light";
}

/** What the visitor picked; "device" when nothing is saved. */
export function readThemeChoice(): ThemeChoice {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isTheme(saved)) return saved;
  } catch {
    // Storage can be unavailable in private or embedded browsing.
  }
  return "device";
}

export const deviceTheme = (): ThemeName => (window.matchMedia(LIGHT).matches ? "light" : "dark");

export const resolveTheme = (choice: ThemeChoice) => (choice === "device" ? deviceTheme() : choice);

/** Calls back when the device switches between light and dark. */
export function onDeviceTheme(callback: () => void) {
  const media = window.matchMedia(LIGHT);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  root.dataset["theme"] = theme;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

/** Theme only, for the stand-alone error page, which carries its own styles. */
export function initThemeScript() {
  return `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${LIGHT}").matches?"light":"dark";var r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme=t;})();`;
}
