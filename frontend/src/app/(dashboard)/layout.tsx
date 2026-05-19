"use client";

import { ReactNode, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { useAppStore } from "@/store/useAppStore";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { isSidebarCollapsed, pageTitle, setPageTitle, fetchProjectSettings } = useAppStore();
  const pathname = usePathname();

  useEffect(() => {
    fetchProjectSettings();
  }, [fetchProjectSettings]);

  // Optionally auto-set page title based on path if not set by the page
  useEffect(() => {
    const pathParts = pathname.split('/').filter(Boolean);
    if (pathParts.length === 0) {
      setPageTitle("Overview");
    } else {
      // Capitalize last part
      const lastPart = pathParts[pathParts.length - 1];
      const title = lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace(/-/g, ' ');
      setPageTitle(title);
    }
  }, [pathname, setPageTitle]);

  return (
    <div className="flex min-h-screen text-on-surface bg-background">
      <Sidebar />
      <main className={`flex-1 ml-0 ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'} transition-all duration-300`}>
        <Header pageTitle={pageTitle} />
        <div className="mt-24 px-container-padding pb-24 md:pb-12">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
