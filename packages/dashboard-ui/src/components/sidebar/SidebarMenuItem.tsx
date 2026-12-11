"use client";

import type { ReactNode } from "react";
import Button from "../utility/button/button";

interface SidebarMenuItemProps {
  children?: ReactNode;
  active?: boolean;
  collapsed?: boolean;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function SidebarMenuItem({
  children,
  active = false,
  collapsed = false,
  className = "",
  onClick,
  href,
}: SidebarMenuItemProps) {
  return (
    <Button
      type="button"
      variant="link"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      href={href}
      className={`
        flex w-full items-center gap-3
        rounded-lg px-3 py-2
        text-left transition-colors


        ${collapsed ? "justify-center" : ""}
        ${className}
      `}
    >
      {children}
    </Button>
  );
}