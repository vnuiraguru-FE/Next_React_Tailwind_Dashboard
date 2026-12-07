"use client";

import { SidebarMenuItem } from "./sidebar.types";
import SidebarMenuItemComponent from "./SidebarMenuItem";

interface SidebarMenuTreeProps {
  items: SidebarMenuItem[];
  pathname: string;
  collapsed: boolean;
  openMenus: string[];
  onToggle: (id: string) => void;
  onCollapsedChange: (value: boolean) => void;
  onMobileClose: () => void;
  level?: number;
}

function isActiveRoute(
  href: string | undefined,
  pathname: string
) {
  if (!href) return false;

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
}

function hasActiveChild(
  item: SidebarMenuItem,
  pathname: string
): boolean {
  if (!item.children) return false;

  return item.children.some(
    (child) =>
      isActiveRoute(child.href, pathname) ||
      hasActiveChild(child, pathname)
  );
}

export default function SidebarMenuTree({
  items,
  pathname,
  collapsed,
  openMenus,
  onToggle,
  onCollapsedChange,
  onMobileClose,
  level = 0,
}: SidebarMenuTreeProps) {
  return (
    <div className="space-y-1">
      {items.map((item) => {
        const hasChildren =
          Boolean(item.children?.length);

        const isOpen =
          openMenus.includes(item.id);

        const isActive =
          isActiveRoute(item.href, pathname);

        const activeChild =
          hasActiveChild(item, pathname);

        const handleClick = () => {
          if (hasChildren) {
            if (collapsed && level === 0) {
              onCollapsedChange(false);
            }

            onToggle(item.id);
          } else {
            onMobileClose();
          }
        };

        return (
          <div key={item.id}>
            <SidebarMenuItemComponent
              item={item}
              level={level}
              collapsed={collapsed}
              isOpen={isOpen}
              isActive={isActive}
              hasActiveChild={activeChild}
              onClick={handleClick}
            />

            {hasChildren && (
              <div
                className={`
                  grid overflow-hidden
                  transition-[grid-template-rows,opacity]
                  duration-300

                  ${
                    isOpen && !collapsed
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }

                  ${collapsed ? "md:hidden" : ""}
                `}
              >
                <div className="overflow-hidden">
                  <div
                    className="
                      ml-4 mt-1
                      border-l 
                      pl-3

                    "
                  >
                    <SidebarMenuTree
                      items={item.children!}
                      pathname={pathname}
                      collapsed={collapsed}
                      openMenus={openMenus}
                      onToggle={onToggle}
                      onCollapsedChange={
                        onCollapsedChange
                      }
                      onMobileClose={
                        onMobileClose
                      }
                      level={level + 1}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}