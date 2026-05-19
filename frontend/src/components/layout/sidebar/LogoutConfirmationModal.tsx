"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface LogoutConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LogoutConfirmationModal({ isOpen, onClose }: LogoutConfirmationModalProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // Panggil BFF proxy logout untuk menghapus cookie HttpOnly secara aman
      const prefix = process.env.NEXT_PUBLIC_API_PROXY_PREFIX || 'be';
      await fetch(`/api/${prefix}/auth/logout`, { method: 'POST' }).catch(() => {});
    } catch {}
    
    // Redirect to login page
    router.push("/login");
    router.refresh();
    
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center mt-2 mb-8">
        <div className="w-20 h-20 bg-error/10 text-error rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-sm">
          <LogOut className="w-10 h-10 ml-1" />
        </div>
        <h4 className="text-2xl font-extrabold text-slate-900 mb-3 font-manrope tracking-tight">Sign Out</h4>
        <p className="text-slate-500 font-manrope leading-relaxed px-4">
          Are you sure you want to sign out? You will need to enter your credentials again to access the dashboard.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-center px-4">
        <Button variant="secondary" onClick={onClose} className="w-full sm:flex-1">
          Cancel
        </Button>
        <Button variant="danger" onClick={handleLogout} className="w-full sm:flex-1 shadow-lg shadow-error/30">
          Sign Out
        </Button>
      </div>
    </Modal>
  );
}
