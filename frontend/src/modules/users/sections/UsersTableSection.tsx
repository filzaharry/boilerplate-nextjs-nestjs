"use client";

import { useState, useEffect } from "react";
import { Filter, Pencil, Search, ShieldCheck, Trash2 } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { User } from "@/types/user";
import { Table } from "@/components/ui/Table";
import { PageHeader } from "@/components/ui/PageHeader";
import { useUserTableColumns } from "./columns";

interface Props {
  openCreateModal: () => void;
  openEditModal: (user: User) => void;
  openDeleteModal: (user: User) => void;
  openFilterModal: () => void;
}

export function UsersTableSection({ openCreateModal, openEditModal, openDeleteModal, openFilterModal }: Props) {
  const { users, loading, pagination, query, setQuery } = useUserStore();

  const handlePageChange = (newPage: number) => {
    setQuery({ page: newPage });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery({ search: e.target.value });
  };

  const columns = useUserTableColumns(openEditModal, openDeleteModal);

  return (
    <div className="mx-auto w-full space-y-gutter">
      {/* Page Header */}
      <PageHeader
        title="Users"
        description="Manage system users and their access levels."
        onCreate={openCreateModal}
        createPermission="user.create"
      />

      {/* Table Card */}
      <div className="bg-white rounded-lg p-6 shadow-[0_20px_40px_rgba(0,0,0,0.04)] flex flex-col gap-4 border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
            <input
              className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 font-manrope outline-none"
              placeholder="Search by Name, Username or Email..."
              type="text"
              value={query.search}
              onChange={handleSearch}
            />
          </div>
          <button
            onClick={openFilterModal}
            className="flex items-center gap-2 px-5 py-3 bg-surface-container-low text-on-surface-variant rounded-xl font-label-sm text-label-sm hover:bg-surface-container transition-all active:scale-95"
          >
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto w-full">
          <Table<User>
            columns={columns}
            data={users}
            keyField="code"
            loading={loading}
            pagination={{
              currentPage: pagination.page,
              lastPage: pagination.last_page,
              total: pagination.total,
              limit: pagination.limit,
              onPageChange: handlePageChange,
            }}
          />
        </div>
      </div>

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
      </div>
    </div>
  );
}
