"use client";

import { useEffect, useState } from "react";
import {
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import Button from "../utility/button/button";


export default function ThemeToggle() {
  const {
    theme,
    setTheme,
  } = useTheme();

  const [mounted, setMounted] =
    useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === "dark";


  return (
    <Button
      variant="link"
      onClick={() =>
        setTheme(
          isDark
            ? "light"
            : "dark"
        )
      }
      iconLeft={
        isDark ? (
          <Sun size={20} />
        ) : (
          <Moon size={20} />
        )
      }
      className="
        rounded-lg
        !px-3 !py-2

        text-gray-700
        hover:bg-gray-100
      "
      title={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
    />
  );
}