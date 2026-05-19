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
  const { showSnackbar, fetchProjectSettings } = useAppStore();
  const [formData, setFormData] = useState<Partial<GenParam>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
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
      setSelectedFile(null);
      setFilePreview(null);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (param) {
        if (formData.key === "LOGO_IMAGE_PATH" && selectedFile) {
          const data = new FormData();
          data.append("key", formData.key || "");
          data.append("description", formData.description || "");
          data.append("file", selectedFile);
          await GenParamService.update(param.code, data);
        } else {
          await GenParamService.update(param.code, formData);
        }
        showSnackbar("Parameter updated successfully", "success");
      } else {
        if (formData.key === "LOGO_IMAGE_PATH" && selectedFile) {
          const data = new FormData();
          data.append("code", `PRM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
          data.append("key", formData.key || "");
          data.append("description", formData.description || "");
          data.append("file", selectedFile);
          await GenParamService.create(data);
        } else {
          const payload = {
            ...formData,
            code: `PRM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
          };
          await GenParamService.create(payload);
        }
        showSnackbar("Parameter created successfully", "success");
      }

      // Dynamically refresh project branding in the sidebar if modified
      if (formData.key === "LOGO_IMAGE_PATH" || formData.key === "PROJECT_TITLE" || formData.key === "PROJECT_SUBTITLE") {
        await fetchProjectSettings();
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
            disabled={!!param}
            icon={<Settings className="w-5 h-5" />}
          />
        </div>
        
        {formData.key === "LOGO_IMAGE_PATH" ? (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Logo Image</label>
            <div className="flex items-center gap-4">
              {(filePreview || formData.value) && (
                <div className="w-16 h-16 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center p-2">
                  <img 
                    src={filePreview || `/api/be${formData.value}`} 
                    alt="Logo Preview" 
                    className="w-full h-full object-contain" 
                  />
                </div>
              )}
              <div className="flex-1">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setSelectedFile(file);
                      setFilePreview(URL.createObjectURL(file));
                    }
                  }}
                  className="block w-full text-sm text-slate-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100"
                />
              </div>
            </div>
          </div>
        ) : (
          <TextInput
            label="Value"
            placeholder="Parameter value..."
            value={formData.value}
            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
            required
          />
        )}
        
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
