import * as react from 'react';
import { ReactNode, ButtonHTMLAttributes, MouseEvent, AnchorHTMLAttributes } from 'react';

interface ThemeProviderProps {
    children: React.ReactNode;
}
declare function ThemeProvider({ children }: ThemeProviderProps): react.JSX.Element;

declare function ThemeToggle(): react.JSX.Element;

type ButtonVariant = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "dark" | "light" | "link";
type ButtonSize = "sm" | "md" | "lg";
interface ButtonProps {
    children?: ReactNode;
    variant?: ButtonVariant;
    outline?: boolean;
    size?: ButtonSize;
    iconLeft?: ReactNode;
    iconRight?: ReactNode;
    fullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
    href?: string;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
    onClick?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    className?: string;
}
type ButtonElementProps = ButtonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonProps>;
type ButtonLinkProps = ButtonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps>;

declare function Button(props: ButtonProps): react.JSX.Element;

type AlertVariant = "default" | "success" | "warning" | "error" | "info";
interface AlertProps {
    variant?: AlertVariant;
    title?: string;
    children?: ReactNode;
    icon?: ReactNode;
    showIcon?: boolean;
    dismissible?: boolean;
    onClose?: () => void;
    className?: string;
}

declare function Alert({ variant, title, children, icon, showIcon, dismissible, onClose, className, }: AlertProps): react.JSX.Element | null;

interface HeaderProps {
    children?: ReactNode;
    className?: string;
    sticky?: boolean;
}
declare function Header({ children, className, sticky, }: HeaderProps): react.JSX.Element;

interface HeaderLeftProps {
    children?: ReactNode;
    className?: string;
}
declare function HeaderLeft({ children, className, }: HeaderLeftProps): react.JSX.Element;

interface HeaderRightProps {
    children?: ReactNode;
    className?: string;
}
declare function HeaderRight({ children, className, }: HeaderRightProps): react.JSX.Element;

interface HeaderTitleProps {
    children?: ReactNode;
    className?: string;
}
declare function HeaderTitle({ children, className, }: HeaderTitleProps): react.JSX.Element;

interface HeaderActionProps {
    children?: ReactNode;
    className?: string;
}
declare function HeaderAction({ children, className, }: HeaderActionProps): react.JSX.Element;

interface SidebarProps$1 {
    children?: ReactNode;
    collapsed?: boolean;
    mobileOpen?: boolean;
    onMobileClose?: () => void;
    className?: string;
}
declare function Sidebar({ children, collapsed, mobileOpen, onMobileClose, className, }: SidebarProps$1): react.JSX.Element;

interface SidebarMenuItemData {
    id: string;
    label: string;
    href?: string;
    icon?: ReactNode;
    children?: SidebarMenuItemData[];
}
interface SidebarProps {
    children?: ReactNode;
    collapsed?: boolean;
    mobileOpen?: boolean;
    onMobileClose?: () => void;
    className?: string;
}
interface SidebarHeaderProps {
    children?: ReactNode;
    className?: string;
}
interface SidebarContentProps {
    children?: ReactNode;
    className?: string;
}
interface SidebarFooterProps {
    children?: ReactNode;
    className?: string;
}

declare function SidebarHeader({ children, className, }: SidebarHeaderProps): react.JSX.Element;

declare function SidebarContent({ children, className, }: SidebarContentProps): react.JSX.Element;

declare function SidebarFooter({ children, className, }: SidebarFooterProps): react.JSX.Element;

interface SidebarMenuItemProps {
    children?: ReactNode;
    active?: boolean;
    collapsed?: boolean;
    className?: string;
    onClick?: () => void;
    href?: string;
}
declare function SidebarMenuItem({ children, active, collapsed, className, onClick, href, }: SidebarMenuItemProps): react.JSX.Element;

interface SidebarMenuTreeProps {
    items: SidebarMenuItemData[];
    pathname?: string;
    collapsed?: boolean;
    openMenus?: string[];
    onToggle?: (id: string) => void;
    onNavigate?: (href: string) => void;
}
declare function SidebarMenuTree({ items, pathname, collapsed, openMenus, onToggle, onNavigate, }: SidebarMenuTreeProps): react.JSX.Element;

interface SidebarToggleProps {
    collapsed: boolean;
    onToggle: () => void;
    expandedIcon?: ReactNode;
    collapsedIcon?: ReactNode;
    className?: string;
    title?: string;
}
declare function SidebarToggle({ collapsed, onToggle, expandedIcon, collapsedIcon, className, title, }: SidebarToggleProps): react.JSX.Element;

declare function useSidebar(initialCollapsed?: boolean): {
    collapsed: boolean;
    mobileOpen: boolean;
    setCollapsed: react.Dispatch<react.SetStateAction<boolean>>;
    setMobileOpen: react.Dispatch<react.SetStateAction<boolean>>;
    toggleCollapsed: () => void;
    toggleMobile: () => void;
    closeMobile: () => void;
};

export { Alert, type AlertProps, type AlertVariant, Button, type ButtonElementProps, type ButtonLinkProps, type ButtonProps, type ButtonSize, type ButtonVariant, Header, HeaderAction, HeaderLeft, HeaderRight, HeaderTitle, Sidebar, SidebarContent, type SidebarContentProps, SidebarFooter, type SidebarFooterProps, SidebarHeader, type SidebarHeaderProps, SidebarMenuItem, type SidebarMenuItemData, SidebarMenuTree, type SidebarProps, SidebarToggle, type SidebarToggleProps, ThemeProvider, ThemeToggle, useSidebar };
