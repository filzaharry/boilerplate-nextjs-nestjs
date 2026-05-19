"use client";

import { User } from "@/types/user";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (user: User) => void;
  openDeleteModal: (user: User) => void;
  openFilterModal: () => void;
}

export function UsersMobileLayout(props: LayoutProps) {
  return (
    <div className="block md:hidden p-4 text-center">
      <p className="text-slate-500 font-manrope">Mobile view for Users is coming soon.</p>
    </div>
  );
}
