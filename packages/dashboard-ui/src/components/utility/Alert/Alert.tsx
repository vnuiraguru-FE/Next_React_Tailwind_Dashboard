"use client";

import { useState } from "react";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Info,
  X,
} from "lucide-react";

import type { AlertProps, AlertVariant } from "./Alert.types";
import { alertVariants } from "./Alert.styles";

const defaultIcons: Record<AlertVariant, React.ReactNode> = {
  default: <Info size={18} />,
  success: <CheckCircle size={18} />,
  warning: <AlertTriangle size={18} />,
  error: <XCircle size={18} />,
  info: <Info size={18} />,
};

export function Alert({
  variant = "default",
  title,
  children,
  icon,
  showIcon = true,
  dismissible = false,
  onClose,
  className = "",
}: AlertProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`
        flex items-start gap-3 rounded-lg border p-4
        ${alertVariants[variant]}
        ${className}
      `}
    >
      {showIcon && (
        <span className="mt-0.5 shrink-0">
          {icon ?? defaultIcons[variant]}
        </span>
      )}

      <div className="min-w-0 flex-1">
        {title && (
          <h4 className="mb-1 text-sm font-semibold">
            {title}
          </h4>
        )}

        {children && (
          <div className="text-sm leading-relaxed opacity-90">
            {children}
          </div>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close alert"
          className="shrink-0 rounded p-1 opacity-70 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}