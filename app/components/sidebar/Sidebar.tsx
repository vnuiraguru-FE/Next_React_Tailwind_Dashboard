"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import SidebarHeader from "./SidebarHeader";
import SidebarContent from "./SidebarContent";
import SidebarFooter from "./SidebarFooter";
import { sidebarMenuItems } from "./sidebar.data";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;

  onCollapsedChange: (
    value: boolean
  ) => void;

  onMobileClose: () => void;
}

function getActiveParents(
  items: typeof sidebarMenuItems,
  pathname: string
): string[] {
  const result: string[] = [];

  function traverse(
    menuItems: typeof sidebarMenuItems
  ) {
    menuItems.forEach((item) => {
      if (!item.children) return;

      const containsActive =
        item.children.some(
          (child) =>
            pathname === child.href ||
            pathname.startsWith(
              `${child.href}/`
            ) ||
            (
              child.children &&
              getActiveParents(
                child.children,
                pathname
              ).length > 0
            )
        );

      if (containsActive) {
        result.push(item.id);
        traverse(item.children);
      }
    });
  }

  traverse(items);

  return result;
}

export default function Sidebar({
  collapsed,
  mobileOpen,
  onCollapsedChange,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();

  const [openMenus, setOpenMenus] =
    useState<string[]>([]);

  // Automatically open active parents
  useEffect(() => {
    const activeParents =
      getActiveParents(
        sidebarMenuItems,
        pathname
      );

    setOpenMenus((previous) => [
      ...new Set([
        ...previous,
        ...activeParents,
      ]),
    ]);
  }, [pathname]);

  const toggleMenu = (id: string) => {
    setOpenMenus((previous) =>
      previous.includes(id)
        ? previous.filter(
            (menuId) =>
              menuId !== id
          )
        : [...previous, id]
    );
  };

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

          ${collapsed
            ? "md:w-20"
            : "md:w-64"
          }

          w-64

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        <SidebarHeader
          collapsed={collapsed}
          onCollapsedChange={
            onCollapsedChange
          }
          onMobileClose={
            onMobileClose
          }
        />

        <SidebarContent
          items={sidebarMenuItems}
          pathname={pathname}
          collapsed={collapsed}
          openMenus={openMenus}
          onToggle={toggleMenu}
          onCollapsedChange={
            onCollapsedChange
          }
          onMobileClose={
            onMobileClose
          }
        />

        <SidebarFooter
          collapsed={collapsed}
        />
      </aside>
    </>
  );
}