"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BarChart3, FileText, Settings } from "lucide-react";

interface MobileNavItem {
  icon: React.ElementType;
  label: string;
  href: string;
}

const mobileNavItems: MobileNavItem[] = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: FileText, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-slate-200/50 flex justify-around items-center py-3 px-4 z-50 bg-white/70 backdrop-blur-lg">
      {mobileNavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? "text-primary" : "text-slate-400 hover:text-primary"
            }`}
          >
            <item.icon 
              className={`w-6 h-6`} 
              strokeWidth={isActive ? 2.5 : 2} 
            />
            <span className={`text-[10px] ${isActive ? "font-bold" : "font-medium"}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
