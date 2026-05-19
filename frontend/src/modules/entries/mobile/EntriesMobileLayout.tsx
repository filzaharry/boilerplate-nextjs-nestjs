"use client";

import { Entry } from "@/types/entry";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (entry: Entry) => void;
  openDeleteModal: (entry: Entry) => void;
  openFilterModal: () => void;
}

export function EntriesMobileLayout(props: LayoutProps) {
  return (
    <div className="block md:hidden p-4 text-center">
      <p className="text-slate-500 font-manrope">Mobile view for Entries is coming soon.</p>
    </div>
  );
}
