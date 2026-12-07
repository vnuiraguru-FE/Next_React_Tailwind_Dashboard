"use client";

import { ThemeToggle } from "@/app/theme";
import Button from "@/app/utility/button/button";
import { Menu } from "lucide-react";


interface AppHeaderProps {
  onMobileMenuClick: () => void;
}

export default function AppHeader({
  onMobileMenuClick,
}: AppHeaderProps) {
  return (
    <header
      className="
        sticky top-0 z-30
        flex h-16
        items-center
        justify-between
        border-b 
        px-4
      "
    >
      <div className="flex items-center gap-4">
        <Button
          variant="link"
          size="sm"
          className="md:hidden"
          onClick={
            onMobileMenuClick
          }
          iconLeft={
            <Menu size={22} />
          }
        />

        <h1
          className="
            text-lg font-semibold
            text-gray-800
          "
        >
          Dashboard
        </h1>
      </div>

      <ThemeToggle />
    </header>
  );
}