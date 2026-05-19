import { RolesDetailBase } from "@/modules/roles/base/RolesDetailBase";

export default function RoleDetailPage({ params }: { params: { code: string } }) {
  return <RolesDetailBase code={params.code} />;
}
