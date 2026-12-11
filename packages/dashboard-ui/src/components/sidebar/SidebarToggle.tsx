
"use client";

import type { ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

export interface SidebarToggleProps {
  collapsed: boolean;
  onToggle: () => void;
  expandedIcon?: ReactNode;
  collapsedIcon?: ReactNode;
  className?: string;
  title?: string;
}

export default function SidebarToggle({
  collapsed,
  onToggle,
  expandedIcon,
  collapsedIcon,
  className = "",
  title,
}: SidebarToggleProps) {
  const label = title ?? (collapsed ? "Expand sidebar" : "Collapse sidebar");

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-expanded={!collapsed}
      title={label}
      className={`
        inline-flex h-9 w-9 items-center justify-center
        rounded-lg
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-indigo-500
        ${className}
      `}
    >
      {collapsed
        ? collapsedIcon ?? <PanelLeftOpen size={20} />
        : expandedIcon ?? <PanelLeftClose size={20} />}
    </button>
  );
}
