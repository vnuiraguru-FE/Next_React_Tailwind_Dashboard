"use client";

import {
  ThemeProvider as NextThemeProvider,
} from "next-themes";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="app-theme"
    >
      {children}
    </NextThemeProvider>
  );
}