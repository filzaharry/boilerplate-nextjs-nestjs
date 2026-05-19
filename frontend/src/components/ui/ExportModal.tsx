"use client";

import React from "react";
import { Modal } from "./Modal";
import { FileDown, Loader2, AlertCircle } from "lucide-react";

interface ExportModalProps {
  isOpen: boolean;
  isExporting: boolean;
  progress: number;
  totalRecords: number;
  processedRecords: number;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  description?: string;
}

export function ExportModal({
  isOpen,
  isExporting,
  progress,
  totalRecords,
  processedRecords,
  onConfirm,
  onCancel,
  title = "Export Data to CSV",
  description = "Are you sure you want to export the data? This action will fetch and compile the records based on your current filters.",
}: ExportModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={isExporting ? () => {} : onCancel}
      title={isExporting ? undefined : title}
    >
      <div className="flex flex-col items-center text-center p-4">
        {!isExporting ? (
          // Confirmation View
          <div className="space-y-6 w-full">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <FileDown className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <p className="text-slate-600 font-body-md text-body-md leading-relaxed">
                {description}
              </p>
              <div className="flex items-center gap-2 justify-center text-xs text-amber-600 bg-amber-50 rounded-xl p-3 mt-2 border border-amber-200/50">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Large datasets may take a few moments to compile.</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 py-3 px-5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-full font-label-sm text-label-sm transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 py-3 px-5 bg-primary text-white hover:bg-primary-container shadow-lg shadow-primary/20 rounded-full font-label-sm text-label-sm transition-all active:scale-95"
              >
                Confirm Export
              </button>
            </div>
          </div>
        ) : (
          // Progress Loading View
          <div className="space-y-6 w-full py-4">
            <div className="mx-auto w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary relative">
              <Loader2 className="w-8 h-8 animate-spin" />
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping opacity-75" style={{ animationDuration: '2s' }} />
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-800 font-manrope">Compiling Data</h4>
                <p className="text-slate-500 text-sm">
                  {processedRecords > 0 
                    ? `Fetched ${processedRecords.toLocaleString()} of ${totalRecords.toLocaleString()} records...`
                    : "Connecting to server..."
                  }
                </p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-[1px] border border-slate-200/30">
                  <div 
                    className="bg-gradient-to-r from-primary to-indigo-600 h-full rounded-full transition-all duration-300 ease-out shadow-[0_0_8px_rgba(0,88,188,0.3)]"
                    style={{ width: `${Math.max(3, progress)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-xs font-semibold text-slate-600 px-1">
                  <span>Progress</span>
                  <span className="text-primary font-bold">{progress}%</span>
                </div>
              </div>
              
              <p className="text-xs text-slate-400 italic">
                Please keep this window open while the export finishes downloading.
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
