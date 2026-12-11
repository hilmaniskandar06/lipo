"use server";

import { revalidatePath } from "next/cache";
import { requirePortalUser } from "@/lib/auth/portal";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export interface ActionResult {
  ok: boolean;
  message?: string;
}

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

async function writeAuditLog(
  supabase: SupabaseClient,
  actorId: string,
  action: string,
  entityType: string,
  entityId: string | null,
): Promise<void> {
  try {
    await supabase.from("audit_logs").insert({
      actor_id: actorId,
      action,
      entity_type: entityType,
      entity_id: entityId,
    });
  } catch {
    // Pencatatan audit bersifat opsional.
  }
}

export async function toggleModuleProgress(
  formData: FormData,
): Promise<ActionResult> {
  const user = await requirePortalUser();
  const moduleId = String(formData.get("moduleId") ?? "");
  const completed = String(formData.get("completed") ?? "false") === "true";

  if (!moduleId) return { ok: false, message: "Modul tidak valid." };

  // Mode demo (tanpa Supabase): tidak ada persistensi.
  if (!isSupabaseConfigured()) return { ok: true };

  try {
    const supabase = await createClient();
    const now = new Date().toISOString();

    const { error } = await supabase.from("learning_progress").upsert(
      {
        student_id: user.id,
        module_id: moduleId,
        is_completed: completed,
        progress_percent: completed ? 100 : 0,
        last_accessed_at: now,
        completed_at: completed ? now : null,
      },
      { onConflict: "student_id,module_id" },
    );

    if (error) return { ok: false, message: error.message };

    await writeAuditLog(
      supabase,
      user.id,
      completed ? "complete_module" : "reopen_module",
      "learning_modules",
      moduleId,
    );
  } catch {
    return { ok: false, message: "Gagal menyimpan progres." };
  }

  revalidatePath("/portal");
  revalidatePath("/portal/kursus");
  return { ok: true };
}

export async function submitAssignment(
  formData: FormData,
): Promise<ActionResult> {
  const user = await requirePortalUser();
  const assignmentId = String(formData.get("assignmentId") ?? "");
  const fileUrl = String(formData.get("fileUrl") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!assignmentId) return { ok: false, message: "Tugas tidak valid." };
  if (!fileUrl && !notes) {
    return { ok: false, message: "Lampirkan tautan berkas atau catatan." };
  }

  if (!isSupabaseConfigured()) {
    return { ok: true, message: "Pengumpulan tersimpan (mode demo)." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("submissions").upsert(
      {
        assignment_id: assignmentId,
        student_id: user.id,
        file_url: fileUrl || null,
        notes: notes || null,
        status: "submitted",
        submitted_at: new Date().toISOString(),
      },
      { onConflict: "assignment_id,student_id" },
    );

    if (error) return { ok: false, message: error.message };

    await writeAuditLog(
      supabase,
      user.id,
      "submit_assignment",
      "submissions",
      assignmentId,
    );
  } catch {
    return { ok: false, message: "Gagal mengumpulkan tugas." };
  }

  revalidatePath("/portal/tugas");
  revalidatePath("/portal");
  return { ok: true, message: "Tugas berhasil dikumpulkan." };
}

export async function updateStudentProfile(
  formData: FormData,
): Promise<ActionResult> {
  const user = await requirePortalUser();
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();

  if (!fullName) return { ok: false, message: "Nama lengkap wajib diisi." };

  if (!isSupabaseConfigured()) {
    return { ok: true, message: "Profil disimpan (mode demo)." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("users")
      .update({ full_name: fullName, phone: phone || null })
      .eq("id", user.id);

    if (error) return { ok: false, message: error.message };

    await supabase
      .from("student_profiles")
      .update({ address: address || null })
      .eq("user_id", user.id);

    await writeAuditLog(supabase, user.id, "update_profile", "users", user.id);
  } catch {
    return { ok: false, message: "Gagal menyimpan profil." };
  }

  revalidatePath("/portal/profil");
  revalidatePath("/portal");
  return { ok: true, message: "Profil berhasil diperbarui." };
}

export async function markAllNotificationsRead(): Promise<ActionResult> {
  const user = await requirePortalUser();

  if (!isSupabaseConfigured()) return { ok: true };

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    if (error) return { ok: false, message: error.message };
  } catch {
    return { ok: false, message: "Gagal memperbarui notifikasi." };
  }

  revalidatePath("/portal/notifikasi");
  revalidatePath("/portal");
  return { ok: true };
}

export async function gradeSubmission(
  formData: FormData,
): Promise<ActionResult> {
  const user = await requirePortalUser();

  if (
    user.role !== "instructor" &&
    user.role !== "admin" &&
    user.role !== "super_admin"
  ) {
    return { ok: false, message: "Akses ditolak." };
  }

  const submissionId = String(formData.get("submissionId") ?? "");
  const status = String(formData.get("status") ?? "reviewed");
  const scoreRaw = String(formData.get("score") ?? "").trim();
  const feedback = String(formData.get("feedback") ?? "").trim();
  const score = scoreRaw === "" ? null : Number(scoreRaw);

  if (!submissionId) return { ok: false, message: "Pengumpulan tidak valid." };

  if (!isSupabaseConfigured()) {
    return { ok: true, message: "Penilaian tersimpan (mode demo)." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("submissions")
      .update({
        status,
        score: score !== null && Number.isFinite(score) ? score : null,
        feedback: feedback || null,
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", submissionId);

    if (error) return { ok: false, message: error.message };

    await writeAuditLog(
      supabase,
      user.id,
      "grade_submission",
      "submissions",
      submissionId,
    );
  } catch {
    return { ok: false, message: "Gagal menyimpan penilaian." };
  }

  revalidatePath("/portal/koreksi");
  revalidatePath("/portal");
  return { ok: true, message: "Penilaian berhasil disimpan." };
}
