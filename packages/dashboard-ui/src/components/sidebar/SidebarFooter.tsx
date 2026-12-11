"use client";

import type { SidebarFooterProps } from "./sidebar.types";

export default function SidebarFooter({
  children,
  className = "",
}: SidebarFooterProps) {
  return (
    <div
      className={`shrink-0 ${className}`}
    >
      {children}
    </div>
  );
}