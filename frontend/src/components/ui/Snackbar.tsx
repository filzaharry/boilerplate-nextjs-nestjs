"use client";

import React, { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

export function Snackbar() {
  const { snackbar, hideSnackbar } = useAppStore();

  useEffect(() => {
    if (snackbar.isOpen) {
      const timer = setTimeout(() => {
        hideSnackbar();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [snackbar.isOpen, hideSnackbar]);

  if (!snackbar.isOpen) return null;

  const styles = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-red-50 border-red-200 text-red-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] animate-in slide-in-from-right-10 duration-300">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg min-w-[300px] ${styles[snackbar.type]}`}>
        {icons[snackbar.type]}
        <p className="text-sm font-bold font-manrope flex-1">{snackbar.message}</p>
        <button 
          onClick={hideSnackbar}
          className="p-1 hover:bg-black/5 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
