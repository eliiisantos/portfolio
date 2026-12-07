import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const KEY = "portfolio-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem(KEY) === "light" ? "light" : "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return { theme, toggle };
}