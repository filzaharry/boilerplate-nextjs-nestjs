"use client";

import { GenParamsTableSection } from "../sections/GenParamsTableSection";

import { GenParam } from "@/types/gen-param";

interface LayoutProps {
  openCreateModal: () => void;
  openEditModal: (param: GenParam) => void;
  openDeleteModal: (param: GenParam) => void;
  openFilterModal: () => void;
}

export function GenParamsDesktopLayout(props: LayoutProps) {
  return (
    <div className="hidden md:block">
      <GenParamsTableSection {...props} />
    </div>
  );
}
