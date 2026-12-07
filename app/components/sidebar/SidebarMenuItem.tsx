"use client";

import {
  ChevronDown,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

import type { SidebarMenuItem as MenuItem } from "./sidebar.types";
import Button from "@/app/utility/button/button";

interface SidebarMenuItemProps {
  item: MenuItem;
  level: number;
  collapsed: boolean;
  isOpen: boolean;
  isActive: boolean;
  hasActiveChild: boolean;
  onClick: () => void;
}

export default function SidebarMenuItem({
  item,
  level,
  collapsed,
  isOpen,
  isActive,
  hasActiveChild,
  onClick,
}: SidebarMenuItemProps) {
  const Icon = item.icon;

  const highlighted = isActive || hasActiveChild;
  const hasChildren = Boolean(item.children?.length);

  return (
    <div className="group relative">
      <Button
        variant="link"
        href={hasChildren ? undefined : item.href}
        onClick={onClick}
        iconLeft={
          Icon ? (
            <Icon
              size={19}
              className="shrink-0"
            />
          ) : undefined
        }
        className={`
          flex w-full items-center  gap-3
          justify-start
          !px-3
          !py-2.5
          rounded-lg
          text-sm
          transition-colors

          ${
            highlighted
              ? `
                bg-indigo-50
                text-indigo-700
                font-semibold
              `
              : `
                text-gray-600
                hover:bg-gray-100
                hover:text-gray-900
              `
          }

          ${collapsed ? "md:justify-center" : ""}
        `}
      >
        {/* Label */}
        <span className={`flex w-full ${collapsed ? "md:hidden" : ""}`}>
          <span
            className={`
              flex-1 truncate text-left`}
          >
            {item.label} 
          </span>
        </span>

        {/* Arrow */}
        {hasChildren && !collapsed && (
          <span className="ml-auto shrink-0">
            {isOpen ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </span>
        )}
      </Button>

      {/* Tooltip */}
      {collapsed && (
        <span
          className="
            pointer-events-none
            absolute left-full top-1/2
            z-50 ml-3
            hidden -translate-y-1/2
            whitespace-nowrap
            rounded-md
            bg-gray-900
            px-3 py-2
            text-xs text-white
            opacity-0
            shadow-lg
            transition-opacity
            group-hover:opacity-100
            md:block
          "
        >
          {item.label}
        </span>
      )}
    </div>
  );
}