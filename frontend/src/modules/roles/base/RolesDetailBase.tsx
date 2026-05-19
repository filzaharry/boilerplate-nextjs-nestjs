"use client";

import { BaseLayout } from "@/components/layout/BaseLayout";
import { RolesDetailDesktopLayout } from "../desktop/RolesDetailDesktopLayout";
import { RolesDetailMobileLayout } from "../mobile/RolesDetailMobileLayout";
import { useRoleStore } from "@/store/useRoleStore";
import { useEffect, useState } from "react";
import { RoleService } from "@/services/role.service";
import { Role } from "@/types/role";

interface RolesDetailBaseProps {
  code: string;
}

export function RolesDetailBase({ code }: RolesDetailBaseProps) {
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const data = await RoleService.findOne(code);
        setRole(data);
      } catch (error) {
        console.error("Failed to fetch role detail:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [code]);

  return (
    <BaseLayout pageTitle={role ? `Permissions: ${role.name}` : "Role Details"}>
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-manrope">Loading permissions...</p>
        </div>
      ) : role ? (
        <>
          <RolesDetailDesktopLayout role={role} />
          <RolesDetailMobileLayout role={role} />
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-slate-500">Role not found.</p>
        </div>
      )}
    </BaseLayout>
  );
}
