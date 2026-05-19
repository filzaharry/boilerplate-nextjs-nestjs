"use client";

import React, { InputHTMLAttributes, forwardRef } from "react";

interface SwitcherProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
}

export const Switcher = forwardRef<HTMLInputElement, SwitcherProps>(
  ({ label, helperText, className = "", ...props }, ref) => {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <label className="flex items-center gap-3 cursor-pointer">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              className="sr-only peer"
              ref={ref}
              {...props}
            />
            {/* Background pill */}
            <div className="w-11 h-6 bg-slate-200 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 peer-checked:bg-primary transition-colors"></div>
            {/* Toggle dot */}
            <div className="absolute left-[2px] bg-white w-5 h-5 rounded-full transition-transform peer-checked:translate-x-5 shadow-sm"></div>
          </div>
          {label && (
            <span className="text-sm font-bold text-slate-700">
              {label}
            </span>
          )}
        </label>
        {helperText && (
          <span className="text-xs text-slate-500">{helperText}</span>
        )}
      </div>
    );
  }
);

Switcher.displayName = "Switcher";
