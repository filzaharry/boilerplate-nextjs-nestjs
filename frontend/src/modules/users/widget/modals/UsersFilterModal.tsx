"use client";

import { useState, useEffect, useCallback } from "react";
import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";
import { RoleService } from "@/services/role.service";
import { UserQuery } from "@/types/user";

interface UsersFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  query: UserQuery;
  setQuery: (query: UserQuery) => void;
}

export function UsersFilterModal({ isOpen, onClose, query, setQuery }: UsersFilterModalProps) {
  const [roles, setRoles] = useState<{ id: string; name: string }[]>([]);

  const fetchRoles = useCallback(async () => {
    try {
      const options = await RoleService.getOptions();
      setRoles(options);
    } catch (error) {
      console.error("Failed to fetch roles:", error);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      Promise.resolve().then(() => {
        fetchRoles();
      });
    }
  }, [isOpen, fetchRoles]);

  const handleReset = () => {
    setQuery({ ...query, search: "", role_id: undefined, page: 1 });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Users"
    >
      <div className="space-y-6">
        <TextInput
          label="Search Keyword"
          placeholder="Search by ID or User"
          value={query.search || ""}
          onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })}
        />

        <SearchableDropdown
          label="Filter by Role"
          options={[
            { label: "All Roles", value: "" },
            ...roles.map(r => ({ label: r.name, value: r.id }))
          ]}
          value={query.role_id || ""}
          onChange={(val) => setQuery({ ...query, role_id: val as string || undefined, page: 1 })}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
        <Button onClick={onClose}>Apply Filters</Button>
      </div>
    </Modal>
  );
}
