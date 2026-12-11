import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  BarChart3,
  UserRound,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { SidebarMenuItem } from "./sidebar.types";


export const sidebarMenuItems: SidebarMenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    id: "users",
    label: "User Management",
    icon: Users,

    children: [
      {
        id: "all-users",
        label: "All Users",
        href: "/users",
        icon: UserRound,
      },

      {
        id: "roles",
        label: "Roles & Permissions",
        icon: ShieldCheck,

        children: [
          {
            id: "roles-list",
            label: "Roles",
            href: "/users/roles",
          },

          {
            id: "permissions",
            label: "Permissions",
            href: "/users/permissions",
          },

          {
            id: "access-control",
            label: "Access Control",
            href: "/users/access-control",
          },
        ],
      },

      {
        id: "user-settings",
        label: "User Settings",
        href: "/users/settings",
        icon: UserCog,
      },
    ],
  },

  {
    id: "reports",
    label: "Reports",
    icon: FileText,

    children: [
      {
        id: "sales",
        label: "Sales Reports",
        href: "/reports/sales",
      },

      {
        id: "users-report",
        label: "User Reports",
        href: "/reports/users",
      },
    ],
  },

  {
    id: "analytics",
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },

  {
    id: "settings",
    label: "Settings",
    icon: Settings,

    children: [
      {
        id: "general",
        label: "General",
        href: "/settings/general",
      },

      {
        id: "appearance",
        label: "Appearance",
        href: "/settings/appearance",
      },
    ],
  },
];