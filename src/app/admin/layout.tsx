import { requireAdmin } from "@/lib/auth/admin";
import { AdminShell } from "@/components/admin/AdminShell";

// Panel admin bersifat dinamis (membaca sesi & data Supabase). Karena Cache
// Components aktif, segmen ini diizinkan memblokir di server.
export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireAdmin();

  return <AdminShell profile={profile}>{children}</AdminShell>;
}
