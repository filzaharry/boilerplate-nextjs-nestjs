import { TableColumn } from "@/components/ui/Table";
import { Entry } from "@/types/entry";
import { ShieldCheck, Pencil, Trash2, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export const useEntryTableColumns = (
  openEditModal: (entry: Entry) => void,
  openDeleteModal: (entry: Entry) => void
): TableColumn<Entry>[] => [
  {
    key: "id",
    label: "Entry ID",
    render: (_, entry) => (
      <div>
        <p className="font-manrope text-sm font-bold text-on-surface">#ENT-{entry.id}</p>
        <p className="text-[10px] text-gray-400 font-mono truncate max-w-[120px]">{entry.uuid}</p>
      </div>
    ),
  },
  {
    key: "fullname",
    label: "User / Sender",
    render: (_, entry) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
          {(entry.fullname || entry.name || "UN").substring(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-on-surface">{entry.fullname || entry.name || "Unknown User"}</p>
          <p className="text-xs text-gray-400">{entry.email || entry.hp || "-"}</p>
        </div>
      </div>
    ),
  },
  {
    key: "coupon",
    label: "Coupon Code",
    render: (_, entry) => (
      <div>
        <span className="font-manrope text-sm font-semibold text-gray-700 bg-gray-100 px-2.5 py-1 rounded">
          {entry.coupon || entry.couponId || "-"}
        </span>
      </div>
    ),
  },
  {
    key: "is_approved",
    label: "Status",
    render: (_, entry) => {
      // 1 -> Approved, 2 -> Rejected, otherwise -> Pending
      if (entry.is_approved === 1) {
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold">
            <CheckCircle className="w-3.5 h-3.5" />
            Approved
          </span>
        );
      } else if (entry.is_approved === 2) {
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold">
            <XCircle className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      } else {
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold">
            <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
            Pending
          </span>
        );
      }
    },
  },
  {
    key: "purchase_amount",
    label: "Purchase Amount",
    align: "right",
    render: (_, entry) => {
      const amount = Number(entry.purchase_amount_admin || entry.purchase_amount || 0);
      const formatted = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(amount);
      return <span className="font-manrope text-sm font-extrabold text-on-surface">{formatted}</span>;
    },
  },
  {
    key: "created_at",
    label: "Date",
    render: (_, entry) => {
      const dateStr = entry.purchase_date || entry.created_at;
      if (!dateStr) return <span className="text-gray-400">-</span>;
      try {
        const formattedDate = new Date(dateStr).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
        return <span className="font-manrope text-sm text-gray-500">{formattedDate}</span>;
      } catch {
        return <span className="font-manrope text-sm text-gray-500">{dateStr}</span>;
      }
    },
  },
  {
    key: "id", // Action column proxy
    label: "Actions",
    align: "center",
    render: (_, entry) => (
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => openEditModal(entry)}
          className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all active:scale-90"
        >
          <Pencil className="w-5 h-5" />
        </button>
        <button
          onClick={() => openDeleteModal(entry)}
          className="p-2 text-gray-400 hover:text-error hover:bg-error/5 rounded-lg transition-all active:scale-90"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    ),
  },
];
