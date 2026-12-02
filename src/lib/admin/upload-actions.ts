"use server";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/auth/admin";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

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
  const directory = path.join(process.cwd(), "storage", "uploads", folder);

  try {
    await mkdir(directory, { recursive: true });
    const bytes = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(directory, filename), bytes);
  } catch {
    return { ok: false, message: "Gagal menyimpan berkas ke penyimpanan lokal." };
  }

  return {
    ok: true,
    message: "Berkas berhasil diunggah.",
    url: `/uploads/${folder}/${filename}`,
  };
}
