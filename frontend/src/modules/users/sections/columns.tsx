import { TableColumn } from "@/components/ui/Table";
import { User } from "@/types/user";
import { ShieldCheck, Pencil, Trash2 } from "lucide-react";

export const useUserTableColumns = (
  openEditModal: (user: User) => void,
  openDeleteModal: (user: User) => void
): TableColumn<User>[] => [
  {
    key: "name",
    label: "User",
    render: (_, user) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
          {user.name.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-on-surface">{user.name}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "username",
    label: "Username",
    render: (_, user) => <span className="font-manrope text-sm text-on-surface">@{user.username}</span>,
  },
  {
    key: "role",
    label: "Role",
    render: (_, user) => (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">
        <ShieldCheck className="w-3 h-3" />
        {user.role?.name || "No Role"}
      </span>
    ),
  },
  {
    key: "phone",
    label: "Phone",
    render: (_, user) => <span className="font-manrope text-sm text-gray-500">{user.phone || "-"}</span>,
  },
  {
    key: "code", // Proxy for actions
    label: "Actions",
    align: "center",
    render: (_, user) => (
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => openEditModal(user)}
          className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all active:scale-90"
        >
          <Pencil className="w-5 h-5" />
        </button>
        <button
          onClick={() => openDeleteModal(user)}
          className="p-2 text-gray-400 hover:text-error hover:bg-error/5 rounded-lg transition-all active:scale-90"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    ),
  },
];
