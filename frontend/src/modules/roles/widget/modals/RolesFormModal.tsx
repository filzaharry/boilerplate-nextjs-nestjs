"use client";

import { useState, useEffect } from "react";
import { Shield, Type, AlignLeft, CheckCircle2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { RoleService } from "@/services/role.service";
import { useAppStore } from "@/store/useAppStore";
import { Role } from "@/types/role";

interface RolesFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: Role | null;
  onSuccess: () => void;
}

export function RolesFormModal({ isOpen, onClose, role, onSuccess }: RolesFormModalProps) {
  const { showSnackbar } = useAppStore();
  const [formData, setFormData] = useState<Partial<Role>>({});
  const [submitting, setSubmitting] = useState(false);

  const [prevRole, setPrevRole] = useState(role);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (role !== prevRole || isOpen !== prevIsOpen) {
    setPrevRole(role);
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setFormData(role ? {
        name: role.name,
        description: role.description,
        is_active: Number(role.is_active),
      } : {
        name: "",
        description: "",
        is_active: 1,
      });
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (role) {
        await RoleService.update(role.code, formData);
        showSnackbar("Role updated successfully", "success");
      } else {
        await RoleService.create(formData);
        showSnackbar("Role created successfully", "success");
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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={role ? "Edit Role" : "Create New Role"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <TextInput
            label="Role Name"
            placeholder="e.g. Administrator, Manager"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            icon={<Type className="w-5 h-5" />}
          />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700">Description</label>
            <div className="relative">
              {/* <AlignLeft className="absolute left-4 top-3 text-slate-400 w-5 h-5 pointer-events-none" /> */}
              <textarea
                className="w-full pl-4 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700 placeholder-slate-400 min-h-[100px] resize-none"
                placeholder="Brief description of the role's responsibilities..."
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-700">Active Status</p>
              <p className="text-xs text-slate-500">Enable or disable this role across the system.</p>
            </div>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, is_active: formData.is_active === 1 ? 0 : 1 })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${formData.is_active === 1 ? "bg-primary" : "bg-slate-300"
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.is_active === 1 ? "translate-x-6" : "translate-x-1"
                  }`}
              />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
          <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save Role"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
