"use client";

import { Role } from "@/types/role";
import { RolesDetailPermissionSection } from "../sections/RolesDetailPermissionSection";

interface RolesDetailDesktopLayoutProps {
  role: Role;
}

export function RolesDetailDesktopLayout({ role }: RolesDetailDesktopLayoutProps) {
  return (
    <div className="hidden md:block space-y-gutter">
      <RolesDetailPermissionSection role={role} />
    </div>
  );
}
