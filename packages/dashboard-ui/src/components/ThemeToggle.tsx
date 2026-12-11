
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="rounded-lg border border-dashboard-border
          bg-dashboard-surface p-2 text-dashboard-text"
      >
        <Sun size={20} />
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="rounded-lg border border-dashboard-border
        bg-dashboard-surface p-2 text-dashboard-text
        hover:opacity-80"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
