/**
 * Decides, before first paint, which theme and which language the visitor gets, and requests
 * only the files that choice needs. Switching later fetches the other set on demand.
 * A saved choice wins; without one, both follow the device.
 * The pages under /videos are Arabic only and are opened from a message, so they always get
 * Arabic and skip the opening sequence.
 */
import darkCss from "../themes/dark.css?url&no-inline";
import lightCss from "../themes/light.css?url&no-inline";
import arabicCss from "../fonts/arabic.css?url&no-inline";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type ThemeName } from "@/config/theme";

/** Holds only a language the visitor picked. (An older key was also written without a choice.) */
export const LANGUAGE_STORAGE_KEY = "ahmed-portfolio-language-choice";
type Language = "ar" | "en";

const themeFiles: Record<ThemeName, string> = { dark: darkCss, light: lightCss };
const fontFiles: Record<Language, string> = {
  ar: arabicCss,
  en: "https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap",
};

/** Stylesheets for visitors without JavaScript, who always get the defaults. */
export const fallbackStyles = [themeFiles[DEFAULT_THEME], fontFiles.ar];

/** Runs inline in the head. document.write keeps the theme file render-blocking, so no flash. */
const BOOT = `(function(themes,fonts,themeKey,languageKey){
var h=document.documentElement;
function read(k){try{return localStorage.getItem(k)}catch(e){return null}}
var t=read(themeKey);if(!themes[t])t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";
var l=new URLSearchParams(location.search).get("lang");if(!fonts[l])l=read(languageKey);
if(!fonts[l]){l="en";var n=navigator.languages||[navigator.language];for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(fonts[c]){l=c;break}}}
var v=(location.pathname+"/").indexOf("/videos/")===0;if(v)l="ar";
h.setAttribute("data-theme",t);h.classList.toggle("dark",t==="dark");h.style.colorScheme=t;
h.lang=l;h.dir=l==="ar"?"rtl":"ltr";h.setAttribute("data-boot","pending");
if(!v&&!matchMedia("(prefers-reduced-motion: reduce)").matches){h.setAttribute("data-intro","play");h.setAttribute("data-held","")}
setTimeout(function(){if(h.getAttribute("data-boot")!=="pending")return;h.setAttribute("data-boot","expired");h.removeAttribute("data-intro");h.removeAttribute("data-held")},6000);
function sheet(id,href){return '<link rel="stylesheet" id="'+id+'" href="'+href+'">'}
function font(w){return '<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/thmanyah/thmanyah-'+w+'.woff2">'}
document.write(sheet("theme-"+t,themes[t]));
if(l==="ar"){document.write(sheet("fonts-ar",fonts.ar)+font(400)+font(700))}
else{document.write('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>');
var k=document.createElement("link");k.rel="stylesheet";k.id="fonts-en";k.href=fonts.en;document.head.appendChild(k)}
})`;

export const bootScript = () =>
  `${BOOT}(${[themeFiles, fontFiles, THEME_STORAGE_KEY, LANGUAGE_STORAGE_KEY]
    .map((value) => JSON.stringify(value))
    .join()})`;

const requests = new Map<string, Promise<void>>();

function ensureSheet(id: string, href: string) {
  if (document.getElementById(id)) return requests.get(id) ?? Promise.resolve();
  const request = new Promise<void>((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = id;
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
  requests.set(id, request);
  return request;
}

export const ensureTheme = (theme: ThemeName) => ensureSheet(`theme-${theme}`, themeFiles[theme]);

/** Fetches the other language's type before the text changes, waiting at most 1.5s. */
export async function ensureFonts(language: Language) {
  const samples =
    language === "ar"
      ? ["400 16px Thmanyah", "700 16px Thmanyah"]
      : ["400 16px Geist", "italic 400 16px 'Instrument Serif'"];
  const load = async () => {
    await ensureSheet(`fonts-${language}`, fontFiles[language]);
    const text = language === "ar" ? "أحمد" : "Ahmed";
    await Promise.allSettled(samples.map((sample) => document.fonts.load(sample, text)));
  };
  await Promise.race([load(), new Promise<void>((resolve) => setTimeout(resolve, 1500))]);
}
