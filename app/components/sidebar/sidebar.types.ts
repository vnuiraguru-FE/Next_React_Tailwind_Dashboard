import type { LucideIcon } from "lucide-react";

export interface SidebarMenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: LucideIcon;
  children?: SidebarMenuItem[];
}

export interface SidebarProps {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onMobileOpenChange?: (open: boolean) => void;
}