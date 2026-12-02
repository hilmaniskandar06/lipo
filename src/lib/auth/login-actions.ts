"use server";

import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  clearLocalSession,
  setLocalSession,
  verifyLocalCredentials,
} from "@/lib/auth/local-session";

interface LocalLoginResult {
  ok: boolean;
  message?: string;
}

export async function localAdminLogin(formData: FormData): Promise<LocalLoginResult> {
  if (isSupabaseConfigured()) {
    return { ok: false, message: "Mode login lokal tidak aktif." };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!verifyLocalCredentials(email, password)) {
    return { ok: false, message: "Email atau kata sandi salah." };
  }

  await setLocalSession({
    id: "local-super-admin",
    email: email.trim(),
    full_name: "Super Admin (Lokal)",
    role: "super_admin",
  });

  return { ok: true };
}

export async function localAdminLogout(): Promise<void> {
  await clearLocalSession();
}
