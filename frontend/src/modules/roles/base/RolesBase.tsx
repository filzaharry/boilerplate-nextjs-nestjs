"use client";

import { useState, useEffect } from "react";
import { BaseLayout } from "@/components/layout/BaseLayout";
import { RolesDesktopLayout } from "../desktop/RolesDesktopLayout";
import { RolesMobileLayout } from "../mobile/RolesMobileLayout";
import { useRoleStore } from "@/store/useRoleStore";
import { Role } from "@/types/role";
import { RolesFormModal } from "../widget/modals/RolesFormModal";
import { RolesDeleteModal } from "../widget/modals/RolesDeleteModal";
import { RolesFilterModal } from "../widget/modals/RolesFilterModal";

export function RolesBase() {
  const { fetchRoles, query, setQuery } = useRoleStore();

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchRoles();
    });
  }, [fetchRoles, query.page, query.search]);

  const openCreateModal = () => {
    setSelectedRole(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (role: Role) => {
    setSelectedRole(role);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (role: Role) => {
    setSelectedRole(role);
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
    <BaseLayout pageTitle="Role Management">
      <RolesDesktopLayout {...layoutProps} />
      <RolesMobileLayout {...layoutProps} />
      
      {/* Modals */}
      <RolesFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        role={selectedRole}
        onSuccess={() => useRoleStore.getState().fetchRoles()}
      />

      <RolesDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        role={selectedRole}
        onSuccess={() => useRoleStore.getState().fetchRoles()}
      />

      <RolesFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        query={query}
        setQuery={setQuery}
      />
    </BaseLayout>
  );
}
