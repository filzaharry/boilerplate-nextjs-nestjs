import { ColumnMapping } from "@/hooks/useExportData";
import { Entry } from "@/types/entry";

export const exportColumns: ColumnMapping<Entry>[] = [
  { header: "ID", key: "id" },
  { header: "Coupon Code", key: "coupon" },
  { header: "Sender Number", key: "sender" },
  { header: "Customer Name", key: "name" },
  { header: "Phone (HP)", key: "hp" },
  { header: "Email Address", key: "email" },
  { header: "City", key: "city" },
  { header: "Purchase Receipt No", key: "purchase_no" },
  { 
    header: "Purchase Amount", 
    key: "purchase_amount", 
    format: (val: unknown) => `Rp ${Number(val || 0).toLocaleString('id-ID')}` 
  },
  { 
    header: "Approval Status", 
    key: "is_approved", 
    format: (val: unknown) => {
      const status = Number(val);
      return status === 1 ? "Approved" : status === 2 ? "Rejected" : "Pending";
    } 
  },
  { 
    header: "Submission Date", 
    key: "created_at", 
    format: (val: unknown) => {
      if (!val) return "";
      return new Date(String(val)).toLocaleString('id-ID');
    } 
  },
];
