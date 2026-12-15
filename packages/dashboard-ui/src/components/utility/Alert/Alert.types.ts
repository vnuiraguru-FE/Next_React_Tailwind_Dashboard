import type { ReactNode } from "react";

export type AlertVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children?: ReactNode;
  icon?: ReactNode;
  showIcon?: boolean;
  dismissible?: boolean;
  onClose?: () => void;
  className?: string;
}