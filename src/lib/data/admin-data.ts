import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export interface AdminDashboardStats {
  students: number;
  activeStudents: number;
  courses: number;
  programs: number;
  scholarships: number;
  awardees: number;
  partnerSchools: number;
  mediaPartners: number;
  corporatePartners: number;
  universityPartners: number;
  unresolvedMessages: number;
  instructors: number;
  enrollments: number;
  pendingSubmissions: number;
  certificates: number;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  entity_type: string;
  created_at: string;
}

const EMPTY_STATS: AdminDashboardStats = {
  students: 0,
  activeStudents: 0,
  courses: 0,
  programs: 0,
  scholarships: 0,
  awardees: 0,
  partnerSchools: 0,
  mediaPartners: 0,
  corporatePartners: 0,
  universityPartners: 0,
  unresolvedMessages: 0,
  instructors: 0,
  enrollments: 0,
  pendingSubmissions: 0,
  certificates: 0,
};

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
  if (!isSupabaseConfigured()) return EMPTY_STATS;

  try {
    const supabase = await createClient();

    const [
      students,
      activeStudents,
      courses,
      programs,
      scholarships,
      awardees,
      partnerSchools,
      mediaPartners,
      corporatePartners,
      universityPartners,
      unresolvedMessages,
      instructors,
      enrollments,
      pendingSubmissions,
      certificates,
    ] = await Promise.all([
      supabase.from("users").select("*", { count: "exact", head: true }).eq("role", "student"),
      supabase.from("users").select("*", { count: "exact", head: true }).eq("role", "student").eq("is_active", true),
      supabase.from("courses").select("*", { count: "exact", head: true }),
      supabase.from("programs").select("*", { count: "exact", head: true }),
      supabase.from("scholarship_programs").select("*", { count: "exact", head: true }),
      supabase.from("scholarship_awardees").select("*", { count: "exact", head: true }),
      supabase.from("partner_schools").select("*", { count: "exact", head: true }),
      supabase.from("media_partners").select("*", { count: "exact", head: true }),
      supabase.from("corporate_partners").select("*", { count: "exact", head: true }),
      supabase.from("university_partners").select("*", { count: "exact", head: true }),
      supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("is_resolved", false),
      supabase.from("instructors").select("*", { count: "exact", head: true }),
      supabase.from("enrollments").select("*", { count: "exact", head: true }),
      supabase.from("submissions").select("*", { count: "exact", head: true }).eq("status", "submitted"),
      supabase.from("certificates").select("*", { count: "exact", head: true }),
    ]);

    return {
      students: students.count ?? 0,
      activeStudents: activeStudents.count ?? 0,
      courses: courses.count ?? 0,
      programs: programs.count ?? 0,
      scholarships: scholarships.count ?? 0,
      awardees: awardees.count ?? 0,
      partnerSchools: partnerSchools.count ?? 0,
      mediaPartners: mediaPartners.count ?? 0,
      corporatePartners: corporatePartners.count ?? 0,
      universityPartners: universityPartners.count ?? 0,
      unresolvedMessages: unresolvedMessages.count ?? 0,
      instructors: instructors.count ?? 0,
      enrollments: enrollments.count ?? 0,
      pendingSubmissions: pendingSubmissions.count ?? 0,
      certificates: certificates.count ?? 0,
    };
  } catch {
    return EMPTY_STATS;
  }
}

export async function getRecentAuditLogs(limit = 6): Promise<AuditLogEntry[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("audit_logs")
      .select("id, action, entity_type, created_at")
      .order("created_at", { ascending: false })
      .limit(limit);

    return (data ?? []) as AuditLogEntry[];
  } catch {
    return [];
  }
}

export interface AuditLogRow {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  created_at: string;
  actor_name: string | null;
  actor_email: string | null;
}

export async function getAuditLogs(
  options: { limit?: number; action?: string } = {},
): Promise<AuditLogRow[]> {
  if (!isSupabaseConfigured()) return [];

  const limit = options.limit ?? 100;

  try {
    const supabase = await createClient();
    let query = supabase
      .from("audit_logs")
      .select(
        "id, action, entity_type, entity_id, created_at, actor:users(full_name, email)",
      )
      .order("created_at", { ascending: false })
      .limit(limit);

    if (options.action) query = query.ilike("action", `%${options.action}%`);

    const { data } = await query;

    return (data ?? []).map((row) => {
      const actor = (row as { actor?: { full_name?: string; email?: string } | null })
        .actor;
      return {
        id: row.id,
        action: row.action,
        entity_type: row.entity_type,
        entity_id: row.entity_id,
        created_at: row.created_at,
        actor_name: actor?.full_name ?? null,
        actor_email: actor?.email ?? null,
      };
    });
  } catch {
    return [];
  }
}

export interface SystemSettingRow {
  key: string;
  value: unknown;
  description: string | null;
}

export async function getSystemSettings(): Promise<SystemSettingRow[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("system_settings")
      .select("key, value, description")
      .order("key", { ascending: true });

    return (data ?? []) as SystemSettingRow[];
  } catch {
    return [];
  }
}

export interface ContactMessageRow {
  id: string;
  sender_name: string;
  sender_email: string;
  sender_phone: string | null;
  subject: string;
  message: string;
  is_resolved: boolean;
  created_at: string;
}

export async function getContactMessages(): Promise<ContactMessageRow[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("contact_messages")
      .select(
        "id, sender_name, sender_email, sender_phone, subject, message, is_resolved, created_at",
      )
      .order("created_at", { ascending: false });

    return (data ?? []) as ContactMessageRow[];
  } catch {
    return [];
  }
}
