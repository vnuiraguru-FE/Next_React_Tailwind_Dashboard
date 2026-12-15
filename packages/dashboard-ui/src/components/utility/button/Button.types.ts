
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "dark"
  | "light"
  | "link";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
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

  onClick?: (
    event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;

  className?: string;
}

export type ButtonElementProps =
  ButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonProps>;

export type ButtonLinkProps =
  ButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps>;
