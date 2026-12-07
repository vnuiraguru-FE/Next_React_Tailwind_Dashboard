"use client";

import Button from "@/app/utility/button/button";
import { LogOut } from "lucide-react";


interface SidebarFooterProps {
  collapsed: boolean;
}

export default function SidebarFooter({
  collapsed,
}: SidebarFooterProps) {
  return (
    <div
      className="
        shrink-0
        border-t 
        p-3
      "
    >
      <Button
        variant="link"
        href="/logout"
        iconLeft={<LogOut size={19} />}
        className="
          flex w-full
          items-center gap-3
          !justify-start
          !px-3
          !py-3
          rounded-lg

          text-gray-600
          hover:bg-gray-100

        "
      >
        <span
          className={
            collapsed
              ? "md:hidden"
              : ""
          }
        >
          Logout
        </span>
      </Button>
    </div>
  );
}