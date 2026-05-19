"use client";

import { Role } from "@/types/role";
import { RolesDetailPermissionSection } from "../sections/RolesDetailPermissionSection";

interface RolesDetailMobileLayoutProps {
  role: Role;
}

export function RolesDetailMobileLayout({ role }: RolesDetailMobileLayoutProps) {
  return (
    <div className="block md:hidden space-y-gutter">
      <RolesDetailPermissionSection role={role} />
    </div>
  );
}
