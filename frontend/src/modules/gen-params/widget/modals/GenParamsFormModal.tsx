"use client";

import { useState, useEffect } from "react";
import { Settings, FileText, LayoutGrid } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { GenParamService } from "@/services/gen-param.service";
import { useAppStore } from "@/store/useAppStore";
import { GenParam } from "@/types/gen-param";

interface GenParamsFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  param: GenParam | null;
  onSuccess: () => void;
}

export function GenParamsFormModal({ isOpen, onClose, param, onSuccess }: GenParamsFormModalProps) {
  const { showSnackbar } = useAppStore();
  const [formData, setFormData] = useState<Partial<GenParam>>({});
  const [submitting, setSubmitting] = useState(false);

  const [prevParam, setPrevParam] = useState(param);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (param !== prevParam || isOpen !== prevIsOpen) {
    setPrevParam(param);
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setFormData(param ? {
        code: param.code,
        key: param.key,
        value: param.value,
        description: param.description,
      } : {
        key: "",
        value: "",
        description: "",
      });
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (param) {
        await GenParamService.update(param.code, formData);
        showSnackbar("Parameter updated successfully", "success");
      } else {
        const payload = {
          ...formData,
          code: `PRM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
        };
        await GenParamService.create(payload);
        showSnackbar("Parameter created successfully", "success");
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
      title={param ? "Edit Parameter" : "Create New Parameter"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
          <TextInput
            label="Key"
            placeholder="e.g. MAINTENANCE_MODE"
            value={formData.key}
            onChange={(e) => setFormData({ ...formData, key: e.target.value })}
            required
            icon={<Settings className="w-5 h-5" />}
          />
        </div>
        
        <TextInput
          label="Value"
          placeholder="Parameter value..."
          value={formData.value}
          onChange={(e) => setFormData({ ...formData, value: e.target.value })}
          required
        />
        
        <TextInput
          label="Description"
          placeholder="Optional description..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          icon={<FileText className="w-5 h-5" />}
        />

        <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save Parameter"}</Button>
        </div>
      </form>
    </Modal>
  );
}
