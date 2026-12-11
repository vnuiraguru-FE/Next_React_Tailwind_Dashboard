"use client";

import type { ReactNode } from "react";

export interface SidebarProps {
  children?: ReactNode;
  collapsed?: boolean;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  className?: string;
}

export default function Sidebar({
  children,
  collapsed = false,
  mobileOpen = false,
  onMobileClose,
  className = "",
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="
            fixed inset-0 z-40
            bg-black/50
            md:hidden
          "
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex flex-col
          border-r
          transition-all duration-300

          md:sticky
          md:top-0
          md:h-screen
          md:translate-x-0

          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }

          ${className}
        `}
      >
        {children}
      </aside>
    </>
  );
}