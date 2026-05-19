"use client";

import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { GenParamQuery } from "@/types/gen-param";

interface GenParamsFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  query: GenParamQuery;
  setQuery: (query: GenParamQuery) => void;
}

export function GenParamsFilterModal({ isOpen, onClose, query, setQuery }: GenParamsFilterModalProps) {
  
  const handleReset = () => {
    setQuery({ ...query, search: "", page: 1 });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Parameters"
    >
      <div className="space-y-6">
        <TextInput
          label="Search Keyword"
          placeholder="Search by Key or Value"
          value={query.search || ""}
          onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
        <Button onClick={onClose}>Apply Filters</Button>
      </div>
    </Modal>
  );
}
