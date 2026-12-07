"use client";

import { SidebarMenuItem } from "./sidebar.types";
import SidebarMenuTree from "./SidebarMenuTree";

interface SidebarContentProps {
  items: SidebarMenuItem[];
  pathname: string;
  collapsed: boolean;
  openMenus: string[];
  onToggle: (id: string) => void;
  onCollapsedChange: (value: boolean) => void;
  onMobileClose: () => void;
}

export default function SidebarContent({
  items,
  pathname,
  collapsed,
  openMenus,
  onToggle,
  onCollapsedChange,
  onMobileClose,
}: SidebarContentProps) {
  return (
    <nav
      className="
        flex-1
        overflow-x-hidden
        overflow-y-auto
        p-3
      "
    >
      <SidebarMenuTree
        items={items}
        pathname={pathname}
        collapsed={collapsed}
        openMenus={openMenus}
        onToggle={onToggle}
        onCollapsedChange={
          onCollapsedChange
        }
        onMobileClose={onMobileClose}
      />
    </nav>
  );
}