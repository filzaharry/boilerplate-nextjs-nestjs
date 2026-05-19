"use client";

import { useState, useEffect } from "react";
import { BaseLayout } from "@/components/layout/BaseLayout";
import { UsersDesktopLayout } from "../desktop/UsersDesktopLayout";
import { UsersMobileLayout } from "../mobile/UsersMobileLayout";
import { useUserStore } from "@/store/useUserStore";
import { User } from "@/types/user";
import { UsersFormModal } from "../widget/modals/UsersFormModal";
import { UsersDeleteModal } from "../widget/modals/UsersDeleteModal";
import { UsersFilterModal } from "../widget/modals/UsersFilterModal";

export function UsersBase() {
  const { fetchUsers, query, setQuery } = useUserStore();

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchUsers();
    });
  }, [fetchUsers, query.page, query.search, query.role_id]);

  const openCreateModal = () => {
    setSelectedUser(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (user: User) => {
    setSelectedUser(user);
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
    <BaseLayout pageTitle="User Management">
      <UsersDesktopLayout {...layoutProps} />
      <UsersMobileLayout {...layoutProps} />

      {/* Modals */}
      <UsersFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        user={selectedUser}
        onSuccess={() => useUserStore.getState().fetchUsers()}
      />

      <UsersDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        user={selectedUser}
        onSuccess={() => useUserStore.getState().fetchUsers()}
      />

      <UsersFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        query={query}
        setQuery={setQuery}
      />
    </BaseLayout>
  );
}
