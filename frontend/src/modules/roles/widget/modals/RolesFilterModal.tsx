"use client";

import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { RoleQuery } from "@/types/role";

interface RolesFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  query: RoleQuery;
  setQuery: (query: Partial<RoleQuery>) => void;
}

export function RolesFilterModal({ isOpen, onClose, query, setQuery }: RolesFilterModalProps) {
  const handleReset = () => {
    setQuery({ search: "", page: 1 });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Roles"
    >
      <div className="space-y-6">
        <TextInput
          label="Search Keyword"
          placeholder="Search by name or code..."
          value={query.search || ""}
          onChange={(e) => setQuery({ search: e.target.value, page: 1 })}
        />

        {/* Placeholder for future filters like status, date, etc. */}
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-xs text-blue-600 font-medium">
            {'Additional filters like "Status" or "Date Created" will be available in the next update.'}
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
        <Button onClick={onClose}>Apply Filters</Button>
      </div>
    </Modal>
  );
}
