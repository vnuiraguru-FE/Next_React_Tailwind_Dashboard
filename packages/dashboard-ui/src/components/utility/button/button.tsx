import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "dark"
  | "light"
  | "link";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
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

  type?: "button" | "submit" | "reset";

  onClick?: () => void;

  className?: string;
  rest?: React.ButtonHTMLAttributes<HTMLButtonElement> | React.AnchorHTMLAttributes<HTMLAnchorElement>;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className">;

export default function Button({
  children,
  variant = "primary",
  outline = false,
  size = "md",
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  loading = false,
  href,
  type = "button",
  onClick,
  className = "",
  ...rest
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm min-h-[36px]",
    md: "px-4 py-2 text-sm min-h-[40px]",
    lg: "px-5 py-3 text-base min-h-[48px]",
  };

const variants = {
  primary: {
    solid:
      `bg-primary border border-primary text-white 
      hover:bg-transparent hover:text-primary 
      focus:ring-primary-500`,
    outline:
      "bg-transparent border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white focus:ring-primary-500",
  },

  secondary: {
    solid:
      "bg-gray-600 border border-gray-600 text-white hover:bg-transparent hover:text-gray-600 focus:ring-gray-500",
    outline:
      "bg-transparent border border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white focus:ring-gray-500",
  },

  success: {
    solid:
      "bg-green-600 border border-green-600 text-white hover:bg-transparent hover:text-green-600 focus:ring-green-500",
    outline:
      "bg-transparent border border-green-600 text-green-600 hover:bg-green-600 hover:text-white focus:ring-green-500",
  },

  danger: {
    solid:
      "bg-red-600 border border-red-600 text-white hover:bg-transparent hover:text-red-600 focus:ring-red-500",
    outline:
      "bg-transparent border border-red-600 text-red-600 hover:bg-red-600 hover:text-white focus:ring-red-500",
  },

  warning: {
    solid:
      "bg-yellow-500 border border-yellow-500 text-black hover:bg-transparent hover:text-yellow-600 focus:ring-yellow-500",
    outline:
      "bg-transparent border border-yellow-500 text-yellow-700 hover:bg-yellow-500 hover:text-black focus:ring-yellow-500",
  },

  info: {
    solid:
      "bg-cyan-600 border border-cyan-600 text-white hover:bg-transparent hover:text-cyan-600 focus:ring-cyan-500",
    outline:
      "bg-transparent border border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-white focus:ring-cyan-500",
  },

  dark: {
    solid:
      "bg-gray-900 border border-gray-900 text-white hover:bg-transparent hover:text-gray-900 focus:ring-gray-700",
    outline:
      "bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white focus:ring-gray-700",
  },

  light: {
    solid:
      "bg-gray-100 border border-gray-300 text-gray-900 hover:bg-transparent hover:text-gray-700 focus:ring-gray-300",
    outline:
      "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-300",
  },
link: {
  solid:
    "bg-transparent border-transparent text-blue-600 hover:text-blue-800 hover:underline focus:ring-0",
  outline:
    "bg-transparent border-transparent text-blue-600 hover:text-blue-800 hover:underline focus:ring-0",
},

};

  const widthStyle = fullWidth ? "w-full" : "";

  const classes = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variants[variant][outline ? "outline" : "solid"]}
    ${widthStyle}
    ${className}
  `;

  const content = (
    <>
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        iconLeft
      )}

      {children && (loading ? "Loading..." : children)}

      {!loading && iconRight}
    </>
  );

  if (href && !disabled) {
    return (
      <Link  {...rest} href={href} className={classes} >
        {content}
      </Link>
    );
  }

  return (
    <button
     {...rest}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={classes}
     
    >
      {content}
    </button>
  );
}