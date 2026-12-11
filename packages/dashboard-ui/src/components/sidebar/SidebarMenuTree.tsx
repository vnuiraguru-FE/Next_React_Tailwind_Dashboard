"use client";

import type { SidebarMenuItemData } from "./sidebar.types";
import SidebarMenuItem from "./SidebarMenuItem";

interface SidebarMenuTreeProps {
  items: SidebarMenuItemData[];
  pathname?: string;
  collapsed?: boolean;
  openMenus?: string[];
  onToggle?: (id: string) => void;
  onNavigate?: (href: string) => void;
}

export default function SidebarMenuTree({
  items,
  pathname = "",
  collapsed = false,
  openMenus = [],
  onToggle,
  onNavigate,
}: SidebarMenuTreeProps) {
  return (
    <nav aria-label="Sidebar navigation">
      <ul className="space-y-1">
        {items.map((item) => {
          const hasChildren = Boolean(
            item.children?.length
          );

          const active =
            Boolean(item.href) &&
            (pathname === item.href ||
              pathname.startsWith(`${item.href}/`));

          const isOpen = openMenus.includes(item.id);

          return (
            <li key={item.id}>
              <SidebarMenuItem
                active={active}
                href={item.href}
                collapsed={collapsed}
                onClick={() => {
                  if (hasChildren) {
                    onToggle?.(item.id);
                  } else if (item.href) {
                    onNavigate?.(item.href);
                  }
                }}
              >
                {item.icon}

                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">
                      {item.label}
                    </span>

                    {hasChildren && (
                      <span aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    )}
                  </>
                )}
              </SidebarMenuItem>

              {hasChildren &&
                isOpen &&
                !collapsed && (
                  <div className="ml-4 mt-1 border-l pl-3">
                    <SidebarMenuTree
                      items={item.children!}
                      pathname={pathname}
                      collapsed={collapsed}
                      openMenus={openMenus}
                      onToggle={onToggle}
                      onNavigate={onNavigate}
                    />
                  </div>
                )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}