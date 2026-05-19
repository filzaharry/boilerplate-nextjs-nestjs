"use client";

import React, { InputHTMLAttributes, forwardRef } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (allProps, ref) => {
    const { label, helperText, error, icon, rightElement, className = "", value, ...props } = allProps;
    const isError = Boolean(error);
    const isControlled = 'value' in allProps;

    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        {label && (
          <label
            className={`text-sm font-bold ${
              isError ? "text-error" : "text-slate-700"
            }`}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex items-center justify-center">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            value={isControlled ? (value ?? "") : undefined}
            className={`w-full ${
              icon ? "pl-11" : "pl-4"
            } ${
              rightElement ? "pr-12" : "pr-4"
            } py-2.5 rounded-xl transition-all outline-none text-slate-700 placeholder-slate-400
              ${
                isError
                  ? "border border-error bg-error/5 focus:ring-2 focus:ring-error/20 focus:border-error"
                  : "border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
              }
            `}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center">
              {rightElement}
            </div>
          )}
        </div>
        {(helperText || error) && (
          <span
            className={`text-xs ${
              isError ? "text-error font-medium" : "text-slate-500"
            }`}
          >
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
