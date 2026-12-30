import { useCallback, useEffect, useMemo } from "react";
import { ALLOWED_THEMES, STORAGE_KEYS } from "../data/studioData.js";
import { ThemeContext } from "../hooks/useTheme.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

function getSystemTheme() {
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function isValidTheme(value) {
  return ALLOWED_THEMES.includes(value);
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEYS.THEME,
    getSystemTheme,
    { validate: isValidTheme },
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, [setTheme]);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
