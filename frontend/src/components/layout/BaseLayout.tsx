"use client";

import { ReactNode, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

interface BaseLayoutProps {
  children: ReactNode;
  pageTitle?: string;
}

export function BaseLayout({
  children,
  pageTitle = "Overview",
}: BaseLayoutProps) {
  const { setPageTitle } = useAppStore();

  useEffect(() => {
    setPageTitle(pageTitle);
  }, [pageTitle, setPageTitle]);

  return (
    <div className="w-full h-full animate-in fade-in duration-500">
      {children}
    </div>
  );
}
