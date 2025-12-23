"use client";
import { useTheme } from "@/context/theme/themeProvider";
import { Button } from "./ui/button";
import { Sun, Moon } from "lucide-react";
import { useCallback, useEffect } from "react";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "u") {
        event.preventDefault();
        setTheme(theme === "light" ? "dark" : "light");
      }

      if (event.key === "t") {
        setTheme(theme === "light" ? "dark" : "light");
      }
    },
    [theme]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  return (
    <Button variant={"outline"} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? <Sun className='size-4' /> : <Moon className='size-4' />}
    </Button>
  );
}
