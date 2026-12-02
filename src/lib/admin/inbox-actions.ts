"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/admin";

export interface InboxActionResult {
  ok: boolean;
  message: string;
}

export async function setMessageResolved(
  id: string,
  resolved: boolean,
): Promise<InboxActionResult> {
  await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase
    .from("contact_messages")
    .update({ is_resolved: resolved })
    .eq("id", id);

  if (error) return { ok: false, message: `Gagal memperbarui: ${error.message}` };

  revalidatePath("/admin/pesan");
  return { ok: true, message: resolved ? "Pesan ditandai selesai." : "Pesan dibuka kembali." };
}

export async function deleteMessage(id: string): Promise<InboxActionResult> {
  await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) return { ok: false, message: `Gagal menghapus: ${error.message}` };

  revalidatePath("/admin/pesan");
  return { ok: true, message: "Pesan berhasil dihapus." };
}
