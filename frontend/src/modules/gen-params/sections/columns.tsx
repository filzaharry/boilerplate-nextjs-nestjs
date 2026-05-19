import { TableColumn } from "@/components/ui/Table";
import { GenParam } from "@/types/gen-param";
import { Settings2, Pencil, Trash2 } from "lucide-react";

export const useGenParamTableColumns = (
  openEditModal: (param: GenParam) => void,
  openDeleteModal: (param: GenParam) => void
): TableColumn<GenParam>[] => [
  {
    key: "code",
    label: "Code",
    render: (_, param) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
          <Settings2 className="w-5 h-5" />
        </div>
        <p className="text-sm font-bold text-on-surface">{param.code}</p>
      </div>
    ),
  },
  {
    key: "key",
    label: "Key",
    render: (_, param) => <span className="font-manrope text-sm font-semibold text-slate-700">{param.key}</span>,
  },
  {
    key: "value",
    label: "Value",
    render: (_, param) => (
      <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded max-w-[200px] truncate block" title={param.value}>
        {param.value}
      </span>
    ),
  },
  {
    key: "description",
    label: "Description",
    render: (_, param) => <span className="font-manrope text-sm text-gray-500 max-w-[250px] truncate block" title={param.description || ""}>{param.description || "-"}</span>,
  },
  {
    key: "code", // Proxy for actions
    label: "Actions",
    align: "center",
    render: (_, param) => (
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => openEditModal(param)}
          className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all active:scale-90"
        >
          <Pencil className="w-5 h-5" />
        </button>
        <button
          onClick={() => openDeleteModal(param)}
          className="p-2 text-gray-400 hover:text-error hover:bg-error/5 rounded-lg transition-all active:scale-90"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    ),
  },
];
