"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { GenParamService } from "@/services/gen-param.service";
import { useAppStore } from "@/store/useAppStore";
import { GenParam } from "@/types/gen-param";

interface GenParamsDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  param: GenParam | null;
  onSuccess: () => void;
}

export function GenParamsDeleteModal({ isOpen, onClose, param, onSuccess }: GenParamsDeleteModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const { showSnackbar } = useAppStore();

  const handleDelete = async () => {
    if (!param) return;
    setSubmitting(true);
    try {
      await GenParamService.remove(param.code);
      showSnackbar("Parameter deleted successfully", "success");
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
      title="Delete Parameter"
    >
      <div className="text-center mt-2 mb-8">
        <div className="w-20 h-20 bg-error/10 text-error rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Trash2 className="w-10 h-10" />
        </div>
        <h4 className="text-2xl font-extrabold text-slate-900 mb-3 font-manrope tracking-tight">Are you sure?</h4>
        <p className="text-slate-500 font-manrope leading-relaxed px-4">
          You are about to delete the parameter <b>{param?.key}</b>. This action cannot be undone.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-center px-4">
        <Button variant="secondary" onClick={onClose} className="w-full sm:flex-1">Cancel</Button>
        <Button variant="danger" onClick={handleDelete} disabled={submitting} className="w-full sm:flex-1 shadow-lg shadow-error/30">
          {submitting ? "Deleting..." : "Delete Now"}
        </Button>
      </div>
    </Modal>
  );
}
