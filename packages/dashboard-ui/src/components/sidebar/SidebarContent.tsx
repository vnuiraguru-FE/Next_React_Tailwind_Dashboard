"use client";

import type { SidebarContentProps } from "./sidebar.types";

export default function SidebarContent({
  children,
  className = "",
}: SidebarContentProps) {
  return (
    <div
      className={`
        flex-1 min-h-0
        overflow-y-auto
        ${className}
      `}
    >
      {children}
    </div>
  );
}