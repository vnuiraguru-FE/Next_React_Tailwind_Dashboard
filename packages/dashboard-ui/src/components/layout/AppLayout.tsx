"use client";

import { useState } from "react";
import { AppHeader } from "../header";
import { Sidebar } from "@/packages/dashboard-ui/src/components/Sidebar";


interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({
  children,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen  ">

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCollapsedChange={setCollapsed}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">

        <AppHeader
          onMobileMenuClick={() => setMobileOpen(true)}
        />

        <main
          className="
            flex-1
            p-4 md:p-6
            text-gray-800
          "
        >
          {children}
        </main>

      </div>
    </div>
  );
}