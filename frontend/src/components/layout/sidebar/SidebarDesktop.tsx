"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplets, LogOut, ChevronDown, ChevronRight, ChevronLeft } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

interface NavItem {
  icon: React.ElementType;
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

interface SidebarDesktopProps {
  navItems: NavItem[];
  onLogoutClick: () => void;
}

export function SidebarDesktop({ navItems, onLogoutClick }: SidebarDesktopProps) {
  const pathname = usePathname();
  const { isSidebarCollapsed, toggleSidebar, projectLogo, projectTitle, projectSubtitle } = useAppStore();
  const [expanded, setExpanded] = useState<string | null>(
    pathname.startsWith('/settings') ? 'Settings' : null
  );

  return (
    <aside className={`fixed left-0 top-0 h-full bg-white border-r border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col p-6 space-y-2 z-50 transition-all duration-300 ${isSidebarCollapsed ? 'w-20 items-center px-4' : 'w-64'} md:flex hidden`}>
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-8 bg-white border border-slate-200 rounded-full p-1 shadow-sm hover:bg-slate-50 transition-colors z-50"
      >
        {isSidebarCollapsed ? <ChevronRight className="w-4 h-4 text-slate-500" /> : <ChevronLeft className="w-4 h-4 text-slate-500" />}
      </button>

      <div className={`flex items-center mb-8 px-2 ${isSidebarCollapsed ? 'justify-center w-full' : 'space-x-3'}`}>
        {projectLogo ? (
          <img 
            src={`/api/be${projectLogo}`} 
            alt="Logo" 
            className="w-10 h-10 object-contain rounded-lg shrink-0" 
          />
        ) : (
          <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center text-white shrink-0">
            <Droplets className="w-6 h-6" />
          </div>
        )}
        {!isSidebarCollapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-lg font-extrabold tracking-tighter text-blue-600 truncate">{projectTitle}</span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold truncate">{projectSubtitle}</span>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden w-full">
        {navItems.map((item) => {
          const hasChildren = !!item.children;
          const isActive = !hasChildren && pathname === item.href;
          const isExpanded = expanded === item.label;

          if (hasChildren) {
            const isAnyChildActive = item.children?.some(child => pathname === child.href) || false;
            return (
              <div key={item.label} className="space-y-1 w-full">
                <button
                  title={isSidebarCollapsed ? item.label : undefined}
                  onClick={() => {
                    if (isSidebarCollapsed) toggleSidebar();
                    setExpanded(isExpanded && !isSidebarCollapsed ? null : item.label);
                  }}
                  className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center px-0' : 'justify-between px-4'} py-3 rounded-full transition-colors ${isAnyChildActive ? "bg-slate-50 text-blue-600" : "text-slate-500 hover:bg-slate-50"}`}
                >
                  <div className={`flex items-center ${isSidebarCollapsed ? 'space-x-0' : 'space-x-3'}`}>
                    <item.icon className={`w-5 h-5 shrink-0`} strokeWidth={isAnyChildActive ? 2.5 : 2} />
                    {!isSidebarCollapsed && <span className="font-manrope text-sm font-medium">{item.label}</span>}
                  </div>
                  {!isSidebarCollapsed && (isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />)}
                </button>
                {isExpanded && !isSidebarCollapsed && (
                  <div className="mt-1 space-y-1">
                    {item.children!.map((child) => {
                      const isChildActive = pathname === child.href;
                      return (
                        <Link
                          key={child.label}
                          href={child.href}
                          className={`flex items-center space-x-3 px-4 py-2.5 text-sm font-manrope rounded-full transition-all duration-200 ${isChildActive
                            ? "text-blue-600 bg-blue-50/50 font-bold"
                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50/80"
                            }`}
                        >
                          {/* Container icon yang ukurannya sama dengan parent (w-5) agar teks sejajar */}
                          <div className="w-5 h-5 flex items-center justify-center shrink-0">
                            <span className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${isChildActive ? "bg-blue-600 scale-125" : "bg-slate-300"}`}></span>
                          </div>
                          <span>{child.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href!}
              title={isSidebarCollapsed ? item.label : undefined}
              className={`flex items-center ${isSidebarCollapsed ? 'justify-center px-0' : 'space-x-3 px-4'} py-3 rounded-full active:scale-[0.98] transition-transform duration-150 w-full ${isActive
                ? "bg-blue-50 text-blue-600"
                : "text-slate-500 hover:bg-slate-50"
                }`}
            >
              <item.icon className={`w-5 h-5 shrink-0`} strokeWidth={isActive ? 2.5 : 2} />
              {!isSidebarCollapsed && <span className="font-manrope text-sm font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="pt-2 border-t border-slate-100 space-y-1 w-full">
        <button
          onClick={onLogoutClick}
          title={isSidebarCollapsed ? "Sign Out" : undefined}
          className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center px-0' : 'space-x-3 px-4'} py-3 text-error hover:bg-error/5 transition-all rounded-full`}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isSidebarCollapsed && <span className="font-manrope text-sm font-medium">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
