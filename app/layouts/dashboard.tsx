"use client";
import { ThemeProvider } from "@/packages/dashboard-ui";
import { AppHeader } from "../components/header";
import AppSidebar from "../components/sidebar/Sidebar";


const DashboardLayout = ({ children }: { children: React.ReactNode }) => {

      // Toggle mobile sidebar
  const handleMobileMenuClick = () => {
    // setMobileOpen((previous) => !previous);
  };
  return (
        <ThemeProvider >
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onMobileMenuClick={handleMobileMenuClick} />
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
    </ThemeProvider>
  );
};

export default DashboardLayout;