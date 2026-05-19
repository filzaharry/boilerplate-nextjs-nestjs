"use client";

import { useState, useEffect } from "react";
import { User as UserIcon, Mail, Phone } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { TextInput } from "@/components/ui/TextInput";
import { Button } from "@/components/ui/Button";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";
import { UserService } from "@/services/user.service";
import { useAppStore } from "@/store/useAppStore";
import { User } from "@/types/user";

interface UsersFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onSuccess: () => void;
}

export function UsersFormModal({ isOpen, onClose, user, onSuccess }: UsersFormModalProps) {
  const { roleOptions, fetchRoleOptions, showSnackbar } = useAppStore();
  const [formData, setFormData] = useState<Partial<User & { password?: string }>>({});
  const [submitting, setSubmitting] = useState(false);

  const [prevUser, setPrevUser] = useState(user);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (user !== prevUser || isOpen !== prevIsOpen) {
    setPrevUser(user);
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setFormData(user ? {
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role_id: user.role_id ? String(user.role_id) : undefined,
      } : {
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
      });
    }
  }

  useEffect(() => {
    if (isOpen) {
      // Fetch role options if empty
      if (roleOptions.length === 0) fetchRoleOptions();
    }
  }, [isOpen, roleOptions.length, fetchRoleOptions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (user) {
        await UserService.update(user.code, formData);
        showSnackbar("User updated successfully", "success");
      } else {
        await UserService.create(formData);
        showSnackbar("User created successfully", "success");
      }
      onSuccess();
      onClose();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Request failed';
      showSnackbar(errorMessage, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={user ? "Edit User" : "Create New User"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Full Name"
            placeholder="Harry Filza"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            icon={<UserIcon className="w-5 h-5" />}
          />
          <TextInput
            label="Username"
            placeholder="harry"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Email Address"
            placeholder="name@company.com"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            icon={<Mail className="w-5 h-5" />}
          />
          <TextInput
            label="Phone Number"
            placeholder="0812..."
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            icon={<Phone className="w-5 h-5" />}
          />
        </div>

        <SearchableDropdown
          label="Role"
          options={roleOptions.map(r => ({ label: r.name, value: r.id }))}
          value={formData.role_id}
          onChange={(val) => setFormData({ ...formData, role_id: val as string })}
        />

        {!user && (
          <TextInput
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 border-t border-slate-100 pt-6">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save User"}</Button>
        </div>
      </form>
    </Modal>
  );
}
