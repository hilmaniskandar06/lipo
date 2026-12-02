"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/admin";
import { getResource, type AdminField } from "@/lib/admin/resources";

export interface ActionResult {
  ok: boolean;
  message: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function coerce(field: AdminField, raw: FormDataEntryValue | null): unknown {
  const str = raw === null ? "" : String(raw);

  switch (field.type) {
    case "checkbox":
      return raw === "on" || str === "true";
    case "number": {
      const num = Number(str);
      return Number.isFinite(num) ? num : 0;
    }
    case "json":
      return str.trim() === "" ? {} : JSON.parse(str);
    case "select":
    case "date":
    case "datetime":
      return str.trim() === "" ? null : str;
    default:
      return str.trim() === "" ? null : str;
  }
}

function isEmptyValue(field: AdminField, value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (field.type === "json")
    return typeof value === "object" && Object.keys(value as object).length === 0;
  return false;
}

export async function saveResource(
  resourceKey: string,
  formData: FormData,
): Promise<ActionResult> {
  const resource = getResource(resourceKey);
  if (!resource) return { ok: false, message: "Resource tidak dikenal." };

  const profile = await requireAdmin();
  const supabase = await createClient();

  const rawId = formData.get("__id");
  const id = typeof rawId === "string" && rawId.length > 0 ? rawId : null;

  const payload: Record<string, unknown> = {};

  for (const field of resource.fields) {
    let value: unknown;
    try {
      value = coerce(field, formData.get(field.name));
    } catch {
      return { ok: false, message: `Format nilai pada "${field.label}" tidak valid.` };
    }

    if (field.required && isEmptyValue(field, value)) {
      return { ok: false, message: `"${field.label}" wajib diisi.` };
    }

    payload[field.name] = value;
  }

  if (resource.slugFrom) {
    const current = payload.slug;
    if (!current || String(current).trim() === "") {
      payload.slug = slugify(String(payload[resource.slugFrom] ?? ""));
    }
  }

  if (resource.setActorColumn && !id) {
    payload[resource.setActorColumn] = profile.id;
  }

  const { error } = id
    ? await supabase.from(resource.table).update(payload).eq("id", id)
    : await supabase.from(resource.table).insert(payload);

  if (error) {
    return { ok: false, message: `Gagal menyimpan: ${error.message}` };
  }

  try {
    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: id ? "update" : "create",
      entity_type: resource.table,
      entity_id: id,
    });
  } catch {
    // Pencatatan audit bersifat opsional.
  }

  for (const path of resource.revalidate) revalidatePath(path);

  return {
    ok: true,
    message: `${resource.singular} berhasil ${id ? "diperbarui" : "ditambahkan"}.`,
  };
}

export async function deleteResource(
  resourceKey: string,
  id: string,
): Promise<ActionResult> {
  const resource = getResource(resourceKey);
  if (!resource) return { ok: false, message: "Resource tidak dikenal." };

  const profile = await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase.from(resource.table).delete().eq("id", id);
  if (error) {
    return { ok: false, message: `Gagal menghapus: ${error.message}` };
  }

  try {
    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: "delete",
      entity_type: resource.table,
      entity_id: id,
    });
  } catch {
    // Pencatatan audit bersifat opsional.
  }

  for (const path of resource.revalidate) revalidatePath(path);

  return { ok: true, message: `${resource.singular} berhasil dihapus.` };
}
