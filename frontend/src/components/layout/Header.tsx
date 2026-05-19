"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

interface HeaderProps {
  pageTitle?: string;
}

export function Header({ pageTitle }: HeaderProps) {
  const pathname = usePathname();
  const { user, fetchMe } = useAuthStore();

  useEffect(() => {
    if (!user) {
      fetchMe();
    }
  }, [user, fetchMe]);

  const getInitials = (name: string) => {
    if (!name) return "??";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 text-slate-500">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 font-manrope tracking-tight">
          {pageTitle}
        </h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          {/* <button className="p-2 text-slate-500 hover:bg-slate-100/50 transition-colors rounded-full active:scale-95 duration-200">
            <Bell className="w-6 h-6" />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100/50 transition-colors rounded-full active:scale-95 duration-200">
            <Settings className="w-6 h-6" />
          </button> */}
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>

          <div className="flex items-center gap-3">
            {/* User Initials Avatar */}
            <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
              {user ? getInitials(user.name) : "..."}
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">
                {user?.name || "Loading..."}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {user?.role?.name || "Access Account"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
