"use client";

import { UsersTableSection } from "../sections/UsersTableSection";

import { User } from "@/types/user";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (user: User) => void;
  openDeleteModal: (user: User) => void;
  openFilterModal: () => void;
}

export function UsersDesktopLayout(props: LayoutProps) {
  return (
    <div className="hidden md:block">
      <UsersTableSection {...props} />
    </div>
  );
}
