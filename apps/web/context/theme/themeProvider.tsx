"use client";
import { createContext, use, useEffect, useState } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";

export const ThemeContext = createContext<{
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}>({
  theme: "light",
  setTheme: () => {},
});

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const theme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (theme) setTheme(theme);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <NextThemeProvider attribute='class' defaultTheme={theme} enableSystem forcedTheme={theme}>
        {children}
      </NextThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const themeContext = use(ThemeContext);
  if (!themeContext) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return themeContext;
}
