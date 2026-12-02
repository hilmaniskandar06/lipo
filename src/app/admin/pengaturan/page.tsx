import { requireSuperAdmin } from "@/lib/auth/admin";
import { getSystemSettings } from "@/lib/data/admin-data";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export default async function AdminPengaturanPage() {
  await requireSuperAdmin();
  const settings = await getSystemSettings();

  return <SettingsEditor settings={settings} />;
}
