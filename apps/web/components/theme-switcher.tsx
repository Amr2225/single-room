"use client";
import { useTheme } from "@/context/theme/themeProvider";
import { Button } from "./ui/button";
import { Sun, Moon } from "lucide-react";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <Button variant={"outline"} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? <Sun className='size-4' /> : <Moon className='size-4' />}
    </Button>
  );
}
