"use client";

import React from "react";
import { LogOut } from "lucide-react";

interface SidebarMobileProps {
  onLogoutClick: () => void;
}

export function SidebarMobile({ onLogoutClick }: SidebarMobileProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 flex justify-around items-center z-50">
      {/* Basic Mobile Navigation Placeholder */}
      <button onClick={onLogoutClick} className="flex flex-col items-center text-error">
        <LogOut className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase mt-1">Sign Out</span>
      </button>
    </div>
  );
}
