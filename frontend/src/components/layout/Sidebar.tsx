"use client";

import React, { useState, useEffect } from "react";
import { SidebarDesktop } from "./sidebar/SidebarDesktop";
import { SidebarMobile } from "./sidebar/SidebarMobile";
import { LogoutConfirmationModal } from "./sidebar/LogoutConfirmationModal";
import { AuthService } from "@/services/auth.service";
import { MasterMenu } from "@/types/auth";
import { getIconByName } from "@/lib/icon-mapper";
import { useAppStore } from "@/store/useAppStore";

export interface NavItem {
  icon: React.ElementType;
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export function Sidebar() {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const { navItems, isNavLoading, setNavItems, setNavLoading } = useAppStore();

  useEffect(() => {
    const fetchMenus = async () => {
      // If we already have navItems, don't fetch again
      if (navItems.length > 0) return;
      
      setNavLoading(true);
      try {
        const menus: MasterMenu[] = await AuthService.getMenus();
        const menusArray = Array.isArray(menus) ? menus : [];
        
        // Transform flat array to nested NavItem structure
        const parents = menusArray.filter(m => !m.parent_id).sort((a, b) => a.sort_order - b.sort_order);
        const children = menusArray.filter(m => m.parent_id);

        const transformed: NavItem[] = parents.map(parent => ({
          icon: getIconByName(parent.icon),
          label: parent.name,
          href: parent.path || undefined,
          children: children
            .filter(child => child.parent_id === parent.id)
            .sort((a, b) => a.sort_order - b.sort_order)
            .map(child => ({
              label: child.name,
              href: child.path
            }))
        }));

        // Cleanup: remove empty children arrays
        transformed.forEach(item => {
          if (item.children && item.children.length === 0) {
            delete item.children;
          }
        });

        setNavItems(transformed);
      } catch (error) {
        console.error("Failed to fetch menus:", error);
      } finally {
        setNavLoading(false);
      }
    };

    fetchMenus();
  }, [navItems.length, setNavItems, setNavLoading]);

  if (isNavLoading && navItems.length === 0) {
    return (
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-100 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </aside>
    );
  }

  return (
    <>
      <SidebarDesktop 
        navItems={navItems} 
        onLogoutClick={() => setIsLogoutModalOpen(true)} 
      />
      
      <SidebarMobile 
        onLogoutClick={() => setIsLogoutModalOpen(true)} 
      />

      <LogoutConfirmationModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
      />
    </>
  );
}
