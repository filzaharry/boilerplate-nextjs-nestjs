"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "text" | "danger" | "dark";
  icon?: string;
}

export function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "px-6 py-2.5 text-sm font-bold rounded-full active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses: Record<string, string> = {
    primary:
      "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-blue-700",
    secondary:
      "bg-white border-2 border-primary text-primary hover:bg-primary/5",
    text: "text-primary hover:bg-primary/10",
    danger: "bg-error text-white shadow-lg shadow-error/20 hover:bg-red-700",
    dark: "bg-slate-900 text-white hover:bg-slate-800",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`}
      {...props}
    >
      {icon && <span className="material-symbols-outlined text-sm">{icon}</span>}
      {children}
    </button>
  );
}
