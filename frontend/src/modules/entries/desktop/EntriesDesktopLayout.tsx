"use client";

import { EntriesTableSection } from "../sections/EntriesTableSection";
import { Entry } from "@/types/entry";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (entry: Entry) => void;
  openDeleteModal: (entry: Entry) => void;
  openFilterModal: () => void;
}

export function EntriesDesktopLayout(props: LayoutProps) {
  return (
    <div className="hidden md:block">
      <EntriesTableSection {...props} />
    </div>
  );
}
