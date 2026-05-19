"use client";

import { RolesTableSection } from "../sections/RolesTableSection";

import { Role } from "@/types/role";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (role: Role) => void;
  openDeleteModal: (role: Role) => void;
  openFilterModal: () => void;
}

export function RolesDesktopLayout(props: LayoutProps) {
  return (
    <div className="hidden md:block">
      <RolesTableSection {...props} />
    </div>
  );
}
