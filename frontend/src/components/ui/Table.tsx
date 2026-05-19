"use client";

import React, { ReactNode } from "react";
import { Pagination } from "./Pagination";

export interface TableColumn<T> {
  key: Extract<keyof T, string>;
  label: string;
  align?: "left" | "center" | "right";
  render?: (value: T[Extract<keyof T, string>], row: T) => ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyField: Extract<keyof T, string>;
  loading?: boolean;
  pagination?: {
    currentPage: number;
    lastPage: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
  };
}

export function Table<T>({
  columns,
  data,
  keyField,
  loading,
  pagination,
}: TableProps<T>) {
  return (
    <div className="rounded-lg border border-slate-100 flex flex-col bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col, index) => (
              <th
                key={`${String(col.key)}-${index}`}
                className={`p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap text-${
                  col.align || "left"
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {loading ? (
            <tr>
              <td
                colSpan={columns.length}
                className="p-10 text-center"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-slate-400">Loading data...</p>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="p-8 text-center text-sm text-slate-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr
                key={String(row[keyField as keyof T])}
                className="group hover:bg-slate-50/50 transition-colors"
              >
                {columns.map((col, index) => (
                  <td
                    key={`${String(col.key)}-${index}`}
                    className={`p-4 text-${col.align || "left"} text-sm text-slate-700`}
                  >
                    {col.render
                      ? col.render(row[col.key], row)
                      : (row[col.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          lastPage={pagination.lastPage}
          total={pagination.total}
          limit={pagination.limit}
          onPageChange={pagination.onPageChange}
        />
      )}
    </div>
  );
}
