import type { ReactNode } from "react";

interface HeaderLeftProps {
  children?: ReactNode;
  className?: string;
}

export default function HeaderLeft({
  children,
  className = "",
}: HeaderLeftProps) {
  return (
    <div
      className={`flex min-w-0 items-center gap-4 ${className}`}
    >
      {children}
    </div>
  );
}