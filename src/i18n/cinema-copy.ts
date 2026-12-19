/** Interface copy for the interactive sections. Portfolio facts stay in language.tsx and data/site.ts. */
import type { Language } from "./language";

const copy = {
  ar: {
    preferences: {
      theme: "المظهر",
      language: "اللغة",
      device: "حسب الجهاز",
      dark: "داكن",
      light: "فاتح",
    },
    alsoLabel: "وأعمل بـ",
    notes: { study: "الدراسة", place: "الموقع", focus: "التركيز" },
    panelReady: "متاح",
    panelExperience: "الخبرة",
    panelToolkit: "الأدوات",
    openWord: ["متا", "ح"],
    openLabel: "متاح.",
    openCta: "ابدأ مشروعك",
    log: "سجل التعلّم والبناء",
    emailAria: "راسل أحمد",
    footerSections: "الأقسام",
    footerElsewhere: "على الشبكة",
    wordmark: "أحمد خالد",
    hello: "يسعدني دائمًا التعرف على أفكار جديدة وفرص مناسبة.",
  },
  en: {
    preferences: {
      theme: "Theme",
      language: "Language",
      device: "Match device",
      dark: "Dark",
      light: "Light",
    },
    alsoLabel: "Works with",
    notes: { study: "Studying", place: "Based in", focus: "Focus" },
    panelReady: "Open",
    panelExperience: "Experience",
    panelToolkit: "Toolkit",
    openWord: ["O", "p", "e", "n"],
    openLabel: "Open.",
    openCta: "Start a project",
    log: "Learning log",
    emailAria: "Email Ahmed",
    footerSections: "Sections",
    footerElsewhere: "Elsewhere",
    wordmark: "Ahmed Khaled",
    hello: "Always glad to hear about thoughtful ideas and good opportunities.",
  },
} as const;

export const getCinemaCopy = (language: Language) => copy[language];
