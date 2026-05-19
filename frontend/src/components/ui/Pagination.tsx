"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  lastPage,
  total,
  limit,
  onPageChange,
}: PaginationProps) {
  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, total);

  return (
    <div className="w-full px-8 py-6 bg-surface-container-low/30 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-gray-500 font-manrope">
        Showing <span className="font-bold text-on-surface">{total === 0 ? 0 : start}</span> to{" "}
        <span className="font-bold text-on-surface">{end}</span> of{" "}
        <span className="font-bold text-on-surface">{total}</span> records
      </p>
      <div className="flex items-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex items-center gap-1 px-4 py-2 bg-white border border-outline-variant rounded-full text-xs font-bold text-on-surface hover:bg-surface-container transition-all active:scale-95 disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, lastPage) }, (_, i) => {
            const p = i + 1;
            return (
              <button
                key={p}
                onClick={() => onPageChange(p)}
                className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                  currentPage === p
                    ? "bg-primary text-white"
                    : "bg-white border border-transparent hover:border-outline-variant text-gray-500"
                }`}
              >
                {p}
              </button>
            );
          })}
          {lastPage > 5 && <span className="text-gray-400 px-1">...</span>}
        </div>
        <button
          disabled={currentPage === lastPage || total === 0}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex items-center gap-1 px-4 py-2 bg-white border border-outline-variant rounded-full text-xs font-bold text-on-surface hover:bg-surface-container transition-all active:scale-95 disabled:opacity-50"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
