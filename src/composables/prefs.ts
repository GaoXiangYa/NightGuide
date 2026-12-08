import { computed, ref } from "vue";

export type ThemeMode = "dark" | "light";
export type FontSize = "small" | "normal" | "large";

const THEME_KEY = "ng:theme";
const FONT_KEY = "ng:font";

function read<T>(key: string, fallback: T): T {
  try {
    const value = uni.getStorageSync(key);
    return value === "" || value === undefined || value === null ? fallback : (value as T);
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    uni.setStorageSync(key, value);
  } catch {
    /* 本地存储不可用时静默降级 */
  }
}

const theme = ref<ThemeMode>(read<ThemeMode>(THEME_KEY, "dark"));
const fontSize = ref<FontSize>(read<FontSize>(FONT_KEY, "normal"));

export function usePrefs() {
  const themeClass = computed(() => (theme.value === "light" ? "theme-light" : "theme-dark"));

  function toggleTheme() {
    theme.value = theme.value === "dark" ? "light" : "dark";
    write(THEME_KEY, theme.value);
  }

  function setFontSize(size: FontSize) {
    fontSize.value = size;
    write(FONT_KEY, size);
  }

  function bumpFontSize() {
    const order: FontSize[] = ["small", "normal", "large"];
    const next = order[(order.indexOf(fontSize.value) + 1) % order.length];
    setFontSize(next);
    return next;
  }

  return { theme, themeClass, toggleTheme, fontSize, setFontSize, bumpFontSize };
}
