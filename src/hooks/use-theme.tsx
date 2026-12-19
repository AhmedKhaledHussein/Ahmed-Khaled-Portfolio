import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type ThemeChoice, type ThemeName } from "@/config/theme";
import { ensureTheme } from "@/lib/boot";
import { applyTheme, onDeviceTheme, readThemeChoice, resolveTheme } from "@/lib/theme";

type ThemeContextValue = {
  /** The theme on screen. */
  theme: ThemeName;
  /** What the visitor picked: a theme, or "device" to follow the system. */
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Match SSR first; the head script has already applied the right appearance.
  const [theme, setTheme] = useState<ThemeName>(DEFAULT_THEME);
  const [choice, setChoiceState] = useState<ThemeChoice>("device");
  const wanted = useRef<ThemeName>(DEFAULT_THEME);

  const show = useCallback((next: ThemeName) => {
    wanted.current = next;
    // The other theme's stylesheet is fetched the first time it is needed.
    void ensureTheme(next).then(() => {
      if (wanted.current !== next) return;
      applyTheme(next);
      setTheme(next);
    });
  }, []);

  useLayoutEffect(() => {
    const saved = readThemeChoice();
    const initial = resolveTheme(saved);
    wanted.current = initial;
    setChoiceState(saved);
    setTheme(initial);
    show(initial);
  }, [show]);

  const setChoice = useCallback(
    (next: ThemeChoice) => {
      setChoiceState(next);
      show(resolveTheme(next));
      try {
        if (next === "device") window.localStorage.removeItem(THEME_STORAGE_KEY);
        else window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // The choice still works for this page when persistence is blocked.
      }
    },
    [show],
  );

  // While following the device, change with it.
  useEffect(
    () => (choice === "device" ? onDeviceTheme(() => show(resolveTheme("device"))) : undefined),
    [choice, show],
  );

  // Keep other open tabs in step.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      const next = readThemeChoice();
      setChoiceState(next);
      show(resolveTheme(next));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [show]);

  const value = useMemo(() => ({ theme, choice, setChoice }), [theme, choice, setChoice]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
