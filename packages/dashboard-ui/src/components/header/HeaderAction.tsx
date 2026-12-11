import type { ReactNode } from "react";

interface HeaderActionProps {
  children?: ReactNode;
  className?: string;
}

export default function HeaderAction({
  children,
  className = "",
}: HeaderActionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}