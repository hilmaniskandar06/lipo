"use server";

import { revalidatePath } from "next/cache";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth/admin";

const NOT_CONFIGURED_MESSAGE =
  "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY terlebih dahulu.";

export interface SettingsActionResult {
  ok: boolean;
  message: string;
}

export async function saveSetting(
  key: string,
  valueJson: string,
  description: string,
): Promise<SettingsActionResult> {
  const profile = await requireSuperAdmin();

  let value: unknown;
  try {
    value = JSON.parse(valueJson);
  } catch {
    return { ok: false, message: "Format JSON tidak valid." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("system_settings")
    .upsert({ key, value, description }, { onConflict: "key" });

  if (error) return { ok: false, message: `Gagal menyimpan: ${error.message}` };

  try {
    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: "update",
      entity_type: "system_settings",
      entity_id: key,
    });
  } catch {
    // Pencatatan audit bersifat opsional.
  }

  revalidatePath("/admin/pengaturan");
  revalidatePath("/");
  return { ok: true, message: "Pengaturan berhasil disimpan." };
}

export async function saveHomepageContent(
  content: unknown,
): Promise<SettingsActionResult> {
  const profile = await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { ok: false, message: NOT_CONFIGURED_MESSAGE };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("system_settings").upsert(
    {
      key: "homepage_content",
      value: content,
      description: "Konten beranda: hero, tentang, dan keunggulan",
    },
    { onConflict: "key" },
  );

  if (error) return { ok: false, message: `Gagal menyimpan: ${error.message}` };

  try {
    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: "update",
      entity_type: "system_settings",
      entity_id: "homepage_content",
    });
  } catch {
    // Pencatatan audit bersifat opsional.
  }

  revalidatePath("/admin/beranda");
  revalidatePath("/");
  return { ok: true, message: "Konten beranda berhasil disimpan." };
}
