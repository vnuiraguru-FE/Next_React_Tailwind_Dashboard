"use client";

import type { SidebarHeaderProps } from "./sidebar.types";

export default function SidebarHeader({
  children,
  className = "",
}: SidebarHeaderProps) {
  return (
    <div
      className={`shrink-0 ${className}`}
    >
      {children}
    </div>
  );
}