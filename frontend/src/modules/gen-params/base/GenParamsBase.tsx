"use client";

import { useState, useEffect } from "react";
import { BaseLayout } from "@/components/layout/BaseLayout";
import { GenParamsDesktopLayout } from "../desktop/GenParamsDesktopLayout";
import { GenParamsMobileLayout } from "../mobile/GenParamsMobileLayout";
import { useGenParamStore } from "@/store/useGenParamStore";
import { GenParam } from "@/types/gen-param";
import { GenParamsFormModal } from "../widget/modals/GenParamsFormModal";
import { GenParamsDeleteModal } from "../widget/modals/GenParamsDeleteModal";
import { GenParamsFilterModal } from "../widget/modals/GenParamsFilterModal";

export function GenParamsBase() {
  const { fetchGenParams, query, setQuery } = useGenParamStore();

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedParam, setSelectedParam] = useState<GenParam | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchGenParams();
    });
  }, [fetchGenParams, query.page, query.search]);

  const openCreateModal = () => {
    setSelectedParam(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (param: GenParam) => {
    setSelectedParam(param);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (param: GenParam) => {
    setSelectedParam(param);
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
    <BaseLayout pageTitle="General Parameters">
      <GenParamsDesktopLayout {...layoutProps} />
      <GenParamsMobileLayout {...layoutProps} />
      
      {/* Modals */}
      <GenParamsFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        param={selectedParam}
        onSuccess={() => useGenParamStore.getState().fetchGenParams()}
      />

      <GenParamsDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        param={selectedParam}
        onSuccess={() => useGenParamStore.getState().fetchGenParams()}
      />

      <GenParamsFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        query={query}
        setQuery={setQuery}
      />
    </BaseLayout>
  );
}
