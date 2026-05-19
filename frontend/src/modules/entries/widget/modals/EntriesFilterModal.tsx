"use client";

import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { DatePicker } from "@/components/ui/DatePicker";
import { Button } from "@/components/ui/Button";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";
import { EntryQuery } from "@/types/entry";

interface EntriesFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  query: EntryQuery;
  setQuery: (query: EntryQuery) => void;
}

export function EntriesFilterModal({ isOpen, onClose, query, setQuery }: EntriesFilterModalProps) {
  const handleReset = () => {
    setQuery({
      ...query,
      search: "",
      status: undefined,
      is_approved: undefined,
      start_date: undefined,
      end_date: undefined,
      page: 1,
    });
  };

  const statusOptions = [
    { label: "All Status", value: "" },
    { label: "Pending", value: "0" },
    { label: "Approved", value: "1" },
    { label: "Rejected", value: "2" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Entries"
      maxWidth="max-w-md"
    >
      <div className="space-y-6">
        <TextInput
          label="Search Keyword"
          placeholder="Search by name, coupon, email..."
          value={query.search || ""}
          onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })}
        />

        <SearchableDropdown
          label="Approval Status"
          options={statusOptions}
          value={query.is_approved || ""}
          onChange={(val) => setQuery({ ...query, is_approved: val as string || undefined, page: 1 })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DatePicker
            label="Start Date"
            value={query.start_date || ""}
            onChange={(e) => setQuery({ ...query, start_date: e.target.value, page: 1 })}
          />
          <DatePicker
            label="End Date"
            value={query.end_date || ""}
            onChange={(e) => setQuery({ ...query, end_date: e.target.value, page: 1 })}
          />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
        <Button onClick={onClose}>Apply Filters</Button>
      </div>
    </Modal>
  );
}
