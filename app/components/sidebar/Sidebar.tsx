"use client";

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenuItemData, SidebarMenuTree, SidebarToggle } from "@vnuiraguru/dashboard-ui";
import { useSidebar } from "@vnuiraguru/dashboard-ui";
import { LayoutGrid } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems: SidebarMenuItemData[] = [
  {
    id: "Dashboard",
    label: "Dashboard",
    href: "/",
    icon: <LayoutGrid />    

  },
  // {
  //   label: "Buttons",
  //   id: "Buttons",
  //   href: "/buttons",
  //   icon: <LayoutGrid />,
  //   // children: [
  //   //   {
  //   //     label: "All Users",
  //   //     id: "All Users",
  //   //     href: "/users",

  //   //   },
  //   //   {
  //   //     label: "Roles & Permissions",
  //   //     id: "Roles & Permissions",

  //   //     children: [
  //   //       {
  //   //         label: "Roles",
  //   //         id: "Roles",
  //   //         href: "/users/roles",
  //   //       },
  //   //       {
  //   //         label: "Permissions",
  //   //         id: "Permissions",
  //   //         href: "/users/permissions",
  //   //       },
  //   //       {
  //   //         label: "Access Control",
  //   //         id: "Access Control",
  //   //         href: "/users/access-control",
  //   //       },
  //   //     ],
  //   //   },
  //   //   {
  //   //     label: "User Settings",
  //   //     id: "User Settings",
  //   //     href: "/users/settings",

  //   //   },
  //   // ],
  // },
    {
    label: "Buttons",
    id: "Buttons",
    href: "/buttons",
    icon: <LayoutGrid />,
  },
      {
    label: "Alerts",
    id: "Alerts",
    href: "/alerts",
    icon: <LayoutGrid />,
  },
  {
    label: "Reports",
    id: "Reports",
    icon: <LayoutGrid />, 

    children: [
      {
        label: "Sales Reports",
        id: "Sales Reports",
        href: "/reports/sales",
      },
      {
        label: "User Reports",
        id: "User Reports",
        href: "/reports/users",
      },
    ],
  },
  {
    label: "Analytics",
    id: "Analytics",
    href: "/analytics",
    icon: <LayoutGrid />,
  },
  {
    label: "Settings",
    id: "Settings",
    icon: <LayoutGrid />, 

    children: [
      {
        label: "General",
        id: "General",
        href: "/settings/general",
      },
      {
        label: "Appearance",
        id: "Appearance",
        href: "/settings/appearance",
      },
    ],
  },
];
const AppSidebar = () => {
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } = useSidebar();
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (id: string) => {
    setOpenMenus((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleNavigate = (href: string) => {
    // Implement navigation logic here, e.g., using Next.js router
  };
  return (
    <Sidebar
      collapsed={collapsed}
      mobileOpen={mobileOpen}
      onMobileClose={closeMobile}
      className="border-gray-200"
    >
      <SidebarHeader className="border-b p-4">
        {
          !collapsed ? <div className="font-bold">My Dashboard</div>: null
        }
        
        <SidebarToggle
          collapsed={collapsed}
          onToggle={toggleCollapsed}
        />
      </SidebarHeader>
      <SidebarContent className="p-3">
        <SidebarMenuTree
          items={menuItems}
          pathname={pathname}
          collapsed={collapsed}
          openMenus={openMenus}
          onToggle={toggleMenu}
          onNavigate={handleNavigate}
        />
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <div>Logged in user</div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;