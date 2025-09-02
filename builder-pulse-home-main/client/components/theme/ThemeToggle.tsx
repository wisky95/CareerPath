import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

function applyTheme(theme: "dark" | "light") {
  const root = document.documentElement.classList;
  if (theme === "dark") root.add("dark");
  else root.remove("dark");
  localStorage.setItem("theme", theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved =
      (localStorage.getItem("theme") as "dark" | "light" | null) || null;
    const isDark = saved
      ? saved === "dark"
      : document.documentElement.classList.contains("dark");
    const next = isDark ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark/light mode"
      onClick={toggle}
      className="rounded-full"
    >
      {theme === "dark" ? (
        <Sun className="size-5" />
      ) : (
        <Moon className="size-5" />
      )}
    </Button>
  );
}
