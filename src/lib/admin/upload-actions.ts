"use server";

import { requireAdmin } from "@/lib/auth/admin";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

const BUCKET = "public-media";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export interface UploadResult {
  ok: boolean;
  message: string;
  url?: string;
}

export async function uploadMedia(formData: FormData): Promise<UploadResult> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      message:
        "Supabase belum dikonfigurasi sehingga gambar tidak dapat diunggah. Isi variabel lingkungan Supabase terlebih dahulu.",
    };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Tidak ada berkas yang dipilih." };
  }

  if (file.size > MAX_SIZE_BYTES) {
    return { ok: false, message: "Ukuran berkas melebihi batas 5 MB." };
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return { ok: false, message: "Tipe berkas tidak didukung. Gunakan JPG, PNG, WEBP, atau GIF." };
  }

  const folder =
    String(formData.get("folder") ?? "misc")
      .replace(/[^a-z0-9-]/gi, "")
      .toLowerCase() || "misc";

  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const objectPath = `${folder}/${filename}`;

  const supabase = await createClient();
  const bytes = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(objectPath, bytes, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return { ok: false, message: `Gagal mengunggah berkas: ${error.message}` };
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);

  return {
    ok: true,
    message: "Berkas berhasil diunggah.",
    url: data.publicUrl,
  };
}
