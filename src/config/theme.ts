/** Theme names and the storage key. The colours are in src/themes.css and src/themes/. */
export type ThemeName = "dark" | "light";
/** A picked theme, or "device" to follow the system setting. */
export type ThemeChoice = ThemeName | "device";

/** Used for the server HTML and for visitors without JavaScript. Everyone else follows the device. */
export const DEFAULT_THEME: ThemeName = "dark";
export const THEME_STORAGE_KEY = "dr-theme";
