"use client";

import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { RoleService } from "@/services/role.service";
import { useAppStore } from "@/store/useAppStore";
import { Role } from "@/types/role";

interface RolesDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: Role | null;
  onSuccess: () => void;
}

export function RolesDeleteModal({ isOpen, onClose, role, onSuccess }: RolesDeleteModalProps) {
  const { showSnackbar } = useAppStore();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!role) return;

    setLoading(true);
    try {
      await RoleService.remove(role.code);
      showSnackbar("Role deleted successfully", "success");
      onSuccess();
      onClose();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Delete failed';
      showSnackbar(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Role"
      maxWidth="max-w-md"
    >
      <div className="flex flex-col items-center text-center p-4">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2">Are you absolutely sure?</h3>
        <p className="text-sm text-slate-500 mb-8">
          This action will delete the role <span className="font-bold text-slate-700">{role?.name}</span>.
          Users assigned to this role might lose access to certain features.
        </p>

        <div className="flex flex-col w-full gap-3">
          <Button
            variant="danger"
            // fullWidth
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete Role"}
          </Button>
          <Button
            variant="secondary"
            // fullWidth
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}
