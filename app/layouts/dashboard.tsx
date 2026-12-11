"use client";
import { AppHeader } from "../components/header";
import AppSidebar from "../components/sidebar/Sidebar";
import { ThemeProvider as NextThemesProvider } from "next-themes";


const DashboardLayout = ({ children }: { children: React.ReactNode }) => {

      // Toggle mobile sidebar
  const handleMobileMenuClick = () => {
    // setMobileOpen((previous) => !previous);
  };
  return (
    <NextThemesProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onMobileMenuClick={handleMobileMenuClick} />
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
    </NextThemesProvider>
  );
};

export default DashboardLayout;