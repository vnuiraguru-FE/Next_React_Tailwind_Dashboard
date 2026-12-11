"use client";

import type { ReactNode } from "react";

interface HeaderProps {
  children?: ReactNode;
  className?: string;
  sticky?: boolean;
}

export default function Header({
  children,
  className = "",
  sticky = true,
}: HeaderProps) {
  return (
    <header
      className={`
        z-30 flex w-full
        items-center justify-between
        border-b p-4
        ${sticky ? "sticky top-0" : ""}
        ${className}
      `}
    >
      {children}
    </header>
  );
}