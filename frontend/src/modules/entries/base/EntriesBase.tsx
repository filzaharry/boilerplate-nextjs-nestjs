"use client";

import { useState, useEffect } from "react";
import { BaseLayout } from "@/components/layout/BaseLayout";
import { EntriesDesktopLayout } from "../desktop/EntriesDesktopLayout";
import { EntriesMobileLayout } from "../mobile/EntriesMobileLayout";
import { useEntryStore } from "@/store/useEntryStore";
import { Entry } from "@/types/entry";
import { EntriesFormModal } from "../widget/modals/EntriesFormModal";
import { EntriesDeleteModal } from "../widget/modals/EntriesDeleteModal";
import { EntriesFilterModal } from "../widget/modals/EntriesFilterModal";

export function EntriesBase() {
  const { fetchEntries, query, setQuery } = useEntryStore();

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchEntries();
    });
  }, [fetchEntries, query.page, query.search, query.status, query.is_approved, query.start_date, query.end_date]);

  const openCreateModal = () => {
    setSelectedEntry(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (entry: Entry) => {
    setSelectedEntry(entry);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (entry: Entry) => {
    setSelectedEntry(entry);
    setIsDeleteModalOpen(true);
  };

  const openFilterModal = () => {
    setIsFilterModalOpen(true);
  };

  const layoutProps = {
    openCreateModal,
    openEditModal,
    openDeleteModal,
    openFilterModal,
  };

  return (
    <BaseLayout pageTitle="Entries Management">
      <EntriesDesktopLayout {...layoutProps} />
      <EntriesMobileLayout {...layoutProps} />

      {/* Modals */}
      <EntriesFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        entry={selectedEntry}
        onSuccess={() => useEntryStore.getState().fetchEntries()}
      />

      <EntriesDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        entry={selectedEntry}
        onSuccess={() => useEntryStore.getState().fetchEntries()}
      />

      <EntriesFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        query={query}
        setQuery={setQuery}
      />
    </BaseLayout>
  );
}
