import type { ReactNode } from "react";

export interface SidebarMenuItemData {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  children?: SidebarMenuItemData[];
}

export interface SidebarProps {
  children?: ReactNode;
  collapsed?: boolean;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  className?: string;
}

export interface SidebarHeaderProps {
  children?: ReactNode;
  className?: string;
}

export interface SidebarContentProps {
  children?: ReactNode;
  className?: string;
}

export interface SidebarFooterProps {
  children?: ReactNode;
  className?: string;
}