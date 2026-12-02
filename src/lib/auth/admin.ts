import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { getLocalSession } from "@/lib/auth/local-session";
import { canAccessAdmin, canManageSystem, type AppRole } from "@/lib/auth/rbac";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: AppRole;
  is_active: boolean;
}

async function fetchAdminProfile(): Promise<AdminProfile | null> {
  if (!isSupabaseConfigured()) {
    const session = await getLocalSession();
    if (!session) return null;

    return {
      id: session.id,
      email: session.email,
      full_name: session.full_name,
      role: session.role,
      is_active: true,
    };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data } = await supabase
      .from("users")
      .select("id, email, full_name, role, is_active")
      .eq("id", user.id)
      .single();

    return (data as AdminProfile) ?? null;
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<AdminProfile> {
  const profile = await fetchAdminProfile();

  if (!profile) redirect("/login?redirect=/admin");
  if (!profile.is_active) redirect("/login?error=akun_nonaktif");
  if (!canAccessAdmin(profile.role)) redirect("/portal");

  return profile;
}

export async function requireSuperAdmin(): Promise<AdminProfile> {
  const profile = await requireAdmin();
  if (!canManageSystem(profile.role)) redirect("/admin");
  return profile;
}
