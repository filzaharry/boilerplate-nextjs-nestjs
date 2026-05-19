import { TableColumn } from "@/components/ui/Table";
import { Role } from "@/types/role";
import { CheckCircle2, XCircle, Pencil, Trash2, Settings } from "lucide-react";
import Link from "next/link";

export const useRoleTableColumns = (
  openEditModal: (role: Role) => void,
  openDeleteModal: (role: Role) => void
): TableColumn<Role>[] => [
  {
    key: "name",
    label: "Role",
    render: (_, role) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
          {role.name.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-on-surface">{role.name}</p>
        </div>
      </div>
    ),
  },
  {
    key: "code",
    label: "Code",
    render: (_, role) => (
      <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">
        {role.code}
      </span>
    ),
  },
  {
    key: "description",
    label: "Description",
    render: (_, role) => (
      <span className="font-manrope text-sm text-gray-500 max-w-xs truncate block">
        {role.description || "-"}
      </span>
    ),
  },
  {
    key: "is_active",
    label: "Status",
    align: "center",
    render: (_, role) => (
      <div className="flex justify-center">
        {role.is_active ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-green-50 text-green-600 uppercase">
            <CheckCircle2 className="w-3 h-3" />
            Active
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-red-50 text-red-600 uppercase">
            <XCircle className="w-3 h-3" />
            Inactive
          </span>
        )}
      </div>
    ),
  },
  {
    key: "code", // Proxy for actions
    label: "Actions",
    align: "center",
    render: (_, role) => (
      <div className="flex items-center justify-center gap-2">
        <Link
          href={`/settings/roles/${role.code}`}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all active:scale-90"
          title="Permission Settings"
        >
          <Settings className="w-5 h-5" />
        </Link>
        <button
          onClick={() => openEditModal(role)}
          className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all active:scale-90"
        >
          <Pencil className="w-5 h-5" />
        </button>
        <button
          onClick={() => openDeleteModal(role)}
          className="p-2 text-gray-400 hover:text-error hover:bg-error/5 rounded-lg transition-all active:scale-90"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    ),
  },
];
