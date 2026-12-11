import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { getLocalSession } from "@/lib/auth/local-session";
import { canAccessPortal, type AppRole } from "@/lib/auth/rbac";

export interface PortalSessionUser {
  id: string;
  email: string;
  full_name: string;
  role: AppRole;
  is_active: boolean;
}

async function fetchPortalUser(): Promise<PortalSessionUser | null> {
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

    return (data as PortalSessionUser) ?? null;
  } catch {
    return null;
  }
}

export async function getPortalUserOrNull(): Promise<PortalSessionUser | null> {
  return fetchPortalUser();
}

export async function requirePortalUser(): Promise<PortalSessionUser> {
  const user = await fetchPortalUser();

  if (!user) redirect("/login?redirect=/portal");
  if (!user.is_active) redirect("/login?error=akun_nonaktif");
  if (!canAccessPortal(user.role)) redirect("/");

  return user;
}
