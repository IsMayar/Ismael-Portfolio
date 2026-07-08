import { useEffect, useState } from "react";
import { Switch, Tooltip } from "@heroui/react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = storedTheme ?? (prefersDark ? "dark" : "light");

    setTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  const isDark = theme === "dark";

  return (
    <Tooltip content={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <Switch
        aria-label="Toggle dark mode"
        color="primary"
        isSelected={isDark}
        size="sm"
        startContent={<Sun className="h-3.5 w-3.5" />}
        endContent={<Moon className="h-3.5 w-3.5" />}
        onValueChange={(selected) => {
          const nextTheme = selected ? "dark" : "light";
          setTheme(nextTheme);
          applyTheme(nextTheme);
        }}
      />
    </Tooltip>
  );
}
