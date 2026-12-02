import { requireSuperAdmin } from "@/lib/auth/admin";
import { ResourcePage } from "@/components/admin/ResourcePage";

export default async function AdminPenggunaPage() {
  await requireSuperAdmin();
  return <ResourcePage resourceKey="pengguna" />;
}
