"use client";

import { X } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
}

export function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-md" }: ModalProps) {
  const [show, setShow] = useState(isOpen);

  // Update state during render to avoid cascading renders in useEffect
  if (isOpen && !show) {
    setShow(true);
  }

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      timeoutId = setTimeout(() => setShow(false), 300); // Wait for transition
    }

    return () => {
      document.body.style.overflow = "unset";
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isOpen]);

  if (!isOpen && !show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 ${isOpen ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 h-screen backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div
        className={`relative w-full ${maxWidth} bg-white backdrop-blur-2xl border border-white/40 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-[32px] overflow-hidden transform transition-all duration-300 ${isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8 opacity-0"
          }`}
      >
        {/* Header (Optional) */}
        {title && (
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/40">
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight font-manrope">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {!title && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors active:scale-95 z-10"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Content */}
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  );
}
