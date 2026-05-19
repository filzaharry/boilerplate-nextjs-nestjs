"use client";

import { FileDown, Plus } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

interface PageHeaderProps {
  title: string;
  description: string;
  onCreate?: () => void;
  onExport?: () => void;
  createPermission?: string;
  exportPermission?: string;
}

export function PageHeader({
  title,
  description,
  onCreate,
  onExport,
  createPermission,
  exportPermission,
}: PageHeaderProps) {
  const { user } = useAuthStore();
  const permissions = user?.permissions || [];

  const canCreate = createPermission ? permissions.includes(createPermission) : true;
  const canExport = exportPermission ? permissions.includes(exportPermission) : true;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-element-gap">
      <div>
        <h2 className="font-headline-xl text-headline-xl text-on-surface">{title}</h2>
        <p className="text-on-surface-variant font-body-md text-body-md mt-1">{description}</p>
      </div>
      <div className="flex items-center gap-3">
        {onExport && canExport && (
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-outline-variant text-on-surface rounded-full font-label-sm text-label-sm hover:bg-surface-container-low transition-all active:scale-95"
          >
            <FileDown className="w-5 h-5" />
            Export
          </button>
        )}
        {onCreate && canCreate && (
          <button
            onClick={onCreate}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-label-sm text-label-sm hover:bg-primary-container shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Create New
          </button>
        )}
      </div>
    </div>
  );
}
