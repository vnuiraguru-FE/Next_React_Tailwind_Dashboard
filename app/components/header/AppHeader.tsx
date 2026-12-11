"use client";

import {
  Header,
  HeaderLeft,
  HeaderRight,
  HeaderTitle,
  ThemeToggle,
  Button
} from "@vnuiraguru/dashboard-ui";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
interface AppHeaderProps {
  onMobileMenuClick: () => void;
}

export default function AppHeader({
  onMobileMenuClick,
}: AppHeaderProps) {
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
    <Header>
      <HeaderLeft>
        <Button
          variant="link"
          size="sm"
          className="md:hidden"
          onClick={onMobileMenuClick}
          iconLeft={<Menu size={22} />}
        />

        <HeaderTitle>
          Dashboard
        </HeaderTitle>
      </HeaderLeft>

      <HeaderRight>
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
      </HeaderRight>
    </Header>
  );
}