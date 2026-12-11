import type { ReactNode } from "react";

interface HeaderRightProps {
  children?: ReactNode;
  className?: string;
}

export default function HeaderRight({
  children,
  className = "",
}: HeaderRightProps) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
    >
      {children}
    </div>
  );
}