"use client";

import Button from "@/app/utility/button/button";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";


interface SidebarHeaderProps {
  collapsed: boolean;
  onCollapsedChange: (value: boolean) => void;
  onMobileClose: () => void;
}

export default function SidebarHeader({
  collapsed,
  onCollapsedChange,
  onMobileClose,
}: SidebarHeaderProps) {
  return (
    <div
      className="
        flex h-16 shrink-0
        items-center justify-between
        border-b border-gray-200
        px-4
      "
    >
      {!collapsed && (
        <h2
          className="
            truncate text-xl font-bold
          "
        >
          My Application
        </h2>
      )}

      {/* Mobile close */}
      <Button
        variant="link"
        size="sm"
        className="md:hidden"
        onClick={onMobileClose}
        iconLeft={<X size={21} />}
      />

      {/* Desktop collapse */}
      <div className="hidden md:block">
        <Button
          variant="link"
          size="sm"
          onClick={() =>
            onCollapsedChange(!collapsed)
          }
          iconLeft={
            collapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )
          }
        />
      </div>
    </div>
  );
}