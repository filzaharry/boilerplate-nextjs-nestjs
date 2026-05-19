"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export function Card({
  children,
  className = "",
  onClick,
  hoverable = false,
}: CardProps) {
  const hoverClass = hoverable
    ? "group transition-all duration-300 cursor-pointer"
    : "";
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg p-6 shadow-[0px_20px_40px_rgba(0,0,0,0.04)] border border-[#E5E5EA] ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
}
