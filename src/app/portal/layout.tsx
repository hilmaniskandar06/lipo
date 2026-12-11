import { requirePortalUser } from "@/lib/auth/portal";
import { PortalShell } from "@/components/portal/PortalShell";

// Portal siswa bersifat dinamis (membaca sesi & data Supabase).
export const instant = false;

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requirePortalUser();

  return (
    <PortalShell user={{ full_name: user.full_name, role: user.role }}>
      {children}
    </PortalShell>
  );
}
