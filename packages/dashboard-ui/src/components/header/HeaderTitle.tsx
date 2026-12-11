import type { ReactNode } from "react";

interface HeaderTitleProps {
  children?: ReactNode;
  className?: string;
}

export default function HeaderTitle({
  children,
  className = "",
}: HeaderTitleProps) {
  return (
    <h1
      className={`
        truncate text-lg font-semibold
        ${className}
      `}
    >
      {children}
    </h1>
  );
}