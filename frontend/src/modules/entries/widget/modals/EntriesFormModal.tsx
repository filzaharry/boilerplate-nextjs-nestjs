"use client";

import { useState } from "react";
import { User as UserIcon, Mail, Phone, Tag, CreditCard, FileText } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { NumberInput } from "@/components/ui/NumberInput";
import { Button } from "@/components/ui/Button";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";
import { EntryService } from "@/services/entry.service";
import { useAppStore } from "@/store/useAppStore";
import { Entry } from "@/types/entry";

interface EntriesFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  entry: Entry | null;
  onSuccess: () => void;
}

export function EntriesFormModal({ isOpen, onClose, entry, onSuccess }: EntriesFormModalProps) {
  const { showSnackbar } = useAppStore();
  const [formData, setFormData] = useState<Partial<Entry>>({});
  const [submitting, setSubmitting] = useState(false);

  const [prevEntry, setPrevEntry] = useState(entry);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (entry !== prevEntry || isOpen !== prevIsOpen) {
    setPrevEntry(entry);
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setFormData(entry ? {
        fullname: entry.fullname || entry.name || "",
        name: entry.name || "",
        email: entry.email || "",
        hp: entry.hp || "",
        coupon: entry.coupon || "",
        purchase_no: entry.purchase_no || "",
        purchase_amount: entry.purchase_amount || 0,
        is_approved: entry.is_approved || 0,
        approve_reason: entry.approve_reason || "",
        message: entry.message || "",
      } : {
        fullname: "",
        name: "",
        email: "",
        hp: "",
        coupon: "",
        purchase_no: "",
        purchase_amount: 0,
        is_approved: 0,
        approve_reason: "",
        message: "",
      });
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (entry) {
        await EntryService.update(entry.id, formData);
        showSnackbar("Entry updated successfully", "success");
      } else {
        await EntryService.create(formData);
        showSnackbar("Entry created successfully", "success");
      }
      onSuccess();
      onClose();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Request failed';
      showSnackbar(errorMessage, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const statusOptions = [
    { label: "Pending / Unprocessed", value: 0 },
    { label: "Approved", value: 1 },
    { label: "Rejected", value: 2 },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={entry ? "Edit Entry Submission" : "Create New Entry Submission"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-6 custom-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              label="Sender Full Name"
              placeholder="Sarah Miller"
              value={formData.fullname}
              onChange={(e) => setFormData({ ...formData, fullname: e.target.value, name: e.target.value })}
              required
              icon={<UserIcon className="w-5 h-5" />}
            />
            <TextInput
              label="Coupon Code"
              placeholder="CPN-90210"
              value={formData.coupon}
              onChange={(e) => setFormData({ ...formData, coupon: e.target.value })}
              required
              icon={<Tag className="w-5 h-5" />}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              label="Email Address"
              placeholder="sarah@example.com"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              icon={<Mail className="w-5 h-5" />}
            />
            <TextInput
              label="Phone Number"
              placeholder="0812..."
              value={formData.hp}
              onChange={(e) => setFormData({ ...formData, hp: e.target.value })}
              icon={<Phone className="w-5 h-5" />}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              label="Purchase Invoice No"
              placeholder="INV/2026/1029"
              value={formData.purchase_no}
              onChange={(e) => setFormData({ ...formData, purchase_no: e.target.value })}
              icon={<FileText className="w-5 h-5" />}
            />
            <NumberInput
              label="Purchase Amount (IDR)"
              placeholder="150000"
              value={formData.purchase_amount}
              onChange={(e) => setFormData({ ...formData, purchase_amount: Number(e.target.value) })}
              icon={<CreditCard className="w-5 h-5" />}
            />
          </div>

          <SearchableDropdown
            label="Approval Status"
            options={statusOptions}
            value={formData.is_approved}
            onChange={(val) => setFormData({ ...formData, is_approved: Number(val) })}
          />

          <TextInput
            label="Approval / Rejection Reason"
            placeholder="Verified purchase invoice data..."
            value={formData.approve_reason}
            onChange={(e) => setFormData({ ...formData, approve_reason: e.target.value })}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save Entry"}</Button>
        </div>
      </form>
    </Modal>
  );
}
