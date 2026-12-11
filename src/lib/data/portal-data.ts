import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { DEFAULT_COURSES } from "@/lib/data/public-data";
import type { AppRole } from "@/lib/auth/rbac";
import type {
  AppNotification,
  Assignment,
  Certificate,
  Course,
  Enrollment,
  LearningMaterial,
  LearningModule,
  LearningProgress,
  LearningVideo,
  Submission,
} from "@/types/database";

// ---------------------------------------------------------------------------
// View models
// ---------------------------------------------------------------------------
export interface PortalProfile {
  id: string;
  email: string;
  full_name: string;
  role: AppRole;
  phone: string | null;
  avatar_url: string | null;
  student_code: string | null;
  school_origin: string | null;
  institution_name: string | null;
  address: string | null;
  date_of_birth: string | null;
}

export interface EnrolledCourse {
  enrollment: Enrollment;
  course: Course;
  moduleCount: number;
  completedCount: number;
  progressPercent: number;
}

export interface ModuleContent {
  module: LearningModule;
  materials: LearningMaterial[];
  videos: LearningVideo[];
  assignments: Assignment[];
  progress: LearningProgress | null;
}

export interface CourseLearning {
  course: Course;
  enrollment: Enrollment | null;
  modules: ModuleContent[];
}

export interface AssignmentWithContext {
  assignment: Assignment;
  moduleTitle: string;
  courseTitle: string;
  courseSlug: string;
  submission: Submission | null;
}

export interface StudentStats {
  activeCourses: number;
  modulesCompleted: number;
  pendingAssignments: number;
  certificates: number;
}

const DEMO_STUDENT_ID = "demo-student";

// ---------------------------------------------------------------------------
// Demo fallback (dipakai saat Supabase belum dikonfigurasi)
// ---------------------------------------------------------------------------
const DEMO_COURSES: Course[] = DEFAULT_COURSES;

const DEMO_MODULES: LearningModule[] = [
  { id: "m-1-1", course_id: "course-1", title: "Modul 1 — Fondasi Listening & Reading", description: "Teknik skimming, scanning, dan identifikasi kata kunci pada setiap bagian tes.", display_order: 1, is_published: true },
  { id: "m-1-2", course_id: "course-1", title: "Modul 2 — Writing Task 1 & 2", description: "Struktur argumen, kohesi antarparagraf, dan kosakata akademik.", display_order: 2, is_published: true },
  { id: "m-1-3", course_id: "course-1", title: "Modul 3 — Speaking & Simulasi Tes", description: "Latihan berbicara terstruktur dan simulasi tes penuh dengan umpan balik.", display_order: 3, is_published: true },
  { id: "m-2-1", course_id: "course-2", title: "Modul 1 — Hiragana, Katakana & Tata Bahasa Dasar", description: "Penguasaan huruf Jepang dan pola kalimat dasar.", display_order: 1, is_published: true },
  { id: "m-2-2", course_id: "course-2", title: "Modul 2 — Kanji Terapan & Percakapan Harian", description: "Kanji N4–N3, percakapan situasional, dan budaya kerja Jepang.", display_order: 2, is_published: true },
  { id: "m-3-1", course_id: "course-3", title: "Modul 1 — CV Global & Profil Profesional", description: "Menyusun CV ATS-friendly dan profil LinkedIn yang kuat.", display_order: 1, is_published: true },
  { id: "m-3-2", course_id: "course-3", title: "Modul 2 — Teknik Wawancara Kerja", description: "Wawancara berbasis kompetensi dan studi kasus nyata.", display_order: 2, is_published: true },
];

const DEMO_MATERIALS: LearningMaterial[] = [
  { id: "mat-1", module_id: "m-1-1", title: "Panduan Strategi Listening", material_type: "text", content_text: "Fokus pada kata kunci, kenali pola pertanyaan, dan latih prediksi jawaban sebelum audio diputar.", file_url: null, is_downloadable: true, display_order: 1 },
  { id: "mat-2", module_id: "m-1-1", title: "Latihan Reading (PDF)", material_type: "pdf", content_text: null, file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", is_downloadable: true, display_order: 2 },
  { id: "mat-3", module_id: "m-1-2", title: "Template Esai Writing Task 2", material_type: "text", content_text: "Gunakan struktur: Introduksi → Argumen 1 → Argumen 2 → Contoh → Kesimpulan.", file_url: null, is_downloadable: true, display_order: 1 },
  { id: "mat-4", module_id: "m-2-1", title: "Tabel Hiragana & Katakana", material_type: "image", content_text: null, file_url: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Japanese%20hiragana%20and%20katakana%20chart%20study%20material&image_size=landscape_4_3", is_downloadable: true, display_order: 1 },
  { id: "mat-5", module_id: "m-3-1", title: "Contoh CV ATS-Friendly", material_type: "resource", content_text: null, file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", is_downloadable: true, display_order: 1 },
];

const DEMO_VIDEOS: LearningVideo[] = [
  { id: "vid-1", module_id: "m-1-1", title: "Pengantar Strategi IELTS", description: "Ringkasan strategi umum menghadapi tes IELTS.", video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration_seconds: 620, display_order: 1 },
  { id: "vid-2", module_id: "m-1-2", title: "Membangun Argumen Writing", description: "Latihan menyusun argumen yang logis dan terstruktur.", video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration_seconds: 540, display_order: 1 },
  { id: "vid-3", module_id: "m-3-2", title: "Simulasi Wawancara Kerja", description: "Contoh sesi wawancara dan hal-hal yang harus dihindari.", video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration_seconds: 480, display_order: 1 },
];

const DEMO_ASSIGNMENTS: Assignment[] = [
  { id: "asg-1", module_id: "m-1-2", title: "Esai Writing Task 2", instructions: "Tulis esai minimal 250 kata tentang dampak teknologi terhadap pendidikan. Unggah dalam format PDF.", due_date: "2026-12-20T17:00:00Z", max_score: 100, is_published: true },
  { id: "asg-2", module_id: "m-1-3", title: "Rekaman Speaking Part 2", instructions: "Rekam monolog 2 menit mengenai topik yang diberikan, lalu unggah berkas audio/video.", due_date: "2026-12-27T17:00:00Z", max_score: 100, is_published: true },
  { id: "asg-3", module_id: "m-3-2", title: "Latihan Wawancara (Berpasangan)", instructions: "Lakukan simulasi wawancara dengan rekan belajar dan unggah catatan hasil evaluasi.", due_date: "2026-12-30T17:00:00Z", max_score: 100, is_published: true },
];

const DEMO_PROGRESS: LearningProgress[] = [
  { id: "prg-1", student_id: DEMO_STUDENT_ID, module_id: "m-1-1", is_completed: true, progress_percent: 100, last_accessed_at: "2026-12-05T09:00:00Z", completed_at: "2026-12-05T09:00:00Z" },
  { id: "prg-2", student_id: DEMO_STUDENT_ID, module_id: "m-1-2", is_completed: false, progress_percent: 60, last_accessed_at: "2026-12-08T13:00:00Z", completed_at: null },
  { id: "prg-3", student_id: DEMO_STUDENT_ID, module_id: "m-2-1", is_completed: true, progress_percent: 100, last_accessed_at: "2026-12-03T10:00:00Z", completed_at: "2026-12-03T10:00:00Z" },
];

const DEMO_SUBMISSIONS: Submission[] = [
  { id: "sub-1", assignment_id: "asg-2", student_id: DEMO_STUDENT_ID, file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", notes: "Rekaman speaking topik hobi.", status: "reviewed", score: 88, feedback: "Pelafalan baik, tingkatkan kelancaran pada bagian akhir.", submitted_at: "2026-12-06T14:00:00Z", reviewed_at: "2026-12-07T09:00:00Z" },
];

const DEMO_CERTIFICATES: Certificate[] = [
  { id: "cert-1", student_id: DEMO_STUDENT_ID, course_id: "course-1", certificate_number: "LIPO-2026-0001", title: "IELTS Intensive Preparation (Band 7.0+)", file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", issued_at: "2026-11-30T08:00:00Z" },
];

const DEMO_NOTIFICATIONS: AppNotification[] = [
  { id: "notif-1", user_id: DEMO_STUDENT_ID, title: "Tugas Baru Ditambahkan", message: "Esai Writing Task 2 telah dibuka. Batas pengumpulan 20 Desember 2026.", category: "tugas", is_read: false, is_global: false, created_at: "2026-12-08T08:00:00Z" },
  { id: "notif-2", user_id: DEMO_STUDENT_ID, title: "Nilai Tugas Keluar", message: "Tugas Speaking Part 2 Anda telah dinilai: 88/100.", category: "tugas", is_read: false, is_global: false, created_at: "2026-12-07T09:05:00Z" },
  { id: "notif-3", user_id: null, title: "Selamat Datang di Portal Siswa", message: "Jelajahi kursus, materi, dan sertifikat Anda di Portal Siswa LIPO Global Edukasi.", category: "umum", is_read: true, is_global: true, created_at: "2026-12-01T08:00:00Z" },
];

const DEMO_ENROLLMENTS: Enrollment[] = [
  { id: "enr-1", student_id: DEMO_STUDENT_ID, course_id: "course-1", status: "active", enrolled_at: "2026-11-01T08:00:00Z", completed_at: null },
  { id: "enr-2", student_id: DEMO_STUDENT_ID, course_id: "course-2", status: "active", enrolled_at: "2026-11-10T08:00:00Z", completed_at: null },
  { id: "enr-3", student_id: DEMO_STUDENT_ID, course_id: "course-3", status: "active", enrolled_at: "2026-11-15T08:00:00Z", completed_at: null },
];

function demoEnrollments(): Enrollment[] {
  return DEMO_ENROLLMENTS;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function computeProgress(
  modules: LearningModule[],
  progress: LearningProgress[],
): { moduleCount: number; completedCount: number; progressPercent: number } {
  const moduleCount = modules.length;
  const completedCount = modules.filter((m) =>
    progress.some((p) => p.module_id === m.id && p.is_completed),
  ).length;
  const progressPercent =
    moduleCount === 0 ? 0 : Math.round((completedCount / moduleCount) * 100);
  return { moduleCount, completedCount, progressPercent };
}

// ---------------------------------------------------------------------------
// Profil
// ---------------------------------------------------------------------------
export async function getPortalProfile(
  user: { id: string; email: string; full_name: string; role: AppRole },
): Promise<PortalProfile> {
  const base: PortalProfile = {
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    role: user.role,
    phone: null,
    avatar_url: null,
    student_code: null,
    school_origin: null,
    institution_name: null,
    address: null,
    date_of_birth: null,
  };

  if (!isSupabaseConfigured()) {
    return { ...base, student_code: "LIPO-DEMO-001", phone: "+62 812 3456 7890", address: "Jakarta Selatan, DKI Jakarta" };
  }

  try {
    const supabase = await createClient();
    const [userRes, profileRes] = await Promise.all([
      supabase.from("users").select("phone, avatar_url").eq("id", user.id).maybeSingle(),
      supabase
        .from("student_profiles")
        .select("student_code, school_origin, institution_name, address, date_of_birth")
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);

    return {
      ...base,
      phone: userRes.data?.phone ?? null,
      avatar_url: userRes.data?.avatar_url ?? null,
      student_code: profileRes.data?.student_code ?? null,
      school_origin: profileRes.data?.school_origin ?? null,
      institution_name: profileRes.data?.institution_name ?? null,
      address: profileRes.data?.address ?? null,
      date_of_birth: profileRes.data?.date_of_birth ?? null,
    };
  } catch {
    return base;
  }
}

// ---------------------------------------------------------------------------
// Kursus Saya
// ---------------------------------------------------------------------------
export async function getEnrolledCourses(
  studentId: string,
): Promise<EnrolledCourse[]> {
  if (!isSupabaseConfigured()) {
    return demoEnrollments().map((enrollment) => {
      const course =
        DEMO_COURSES.find((c) => c.id === enrollment.course_id) ?? DEMO_COURSES[0];
      const modules = DEMO_MODULES.filter((m) => m.course_id === course.id);
      const progress = DEMO_PROGRESS.filter((p) => p.student_id === DEMO_STUDENT_ID);
      return { enrollment, course, ...computeProgress(modules, progress) };
    });
  }

  try {
    const supabase = await createClient();
    const { data: enrollments } = await supabase
      .from("enrollments")
      .select("*")
      .eq("student_id", studentId)
      .order("enrolled_at", { ascending: false });

    if (!enrollments?.length) return [];

    const courseIds = enrollments.map((e) => e.course_id);
    const [coursesRes, modulesRes, progressRes] = await Promise.all([
      supabase.from("courses").select("*, course_categories(name)").in("id", courseIds),
      supabase.from("learning_modules").select("*").in("course_id", courseIds).eq("is_published", true),
      supabase.from("learning_progress").select("*").eq("student_id", studentId),
    ]);

    const courses = (coursesRes.data ?? []).map((row) => {
      const joined = (row as { course_categories?: { name?: string } | null }).course_categories;
      return { ...(row as Course), category_name: joined?.name ?? null };
    });
    const modules = (modulesRes.data ?? []) as LearningModule[];
    const progress = (progressRes.data ?? []) as LearningProgress[];

    return (enrollments as Enrollment[])
      .map((enrollment): EnrolledCourse | null => {
        const course = courses.find((c) => c.id === enrollment.course_id);
        if (!course) return null;
        const courseModules = modules.filter((m) => m.course_id === course.id);
        return { enrollment, course, ...computeProgress(courseModules, progress) };
      })
      .filter((item): item is EnrolledCourse => item !== null);
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Pembelajaran per kursus
// ---------------------------------------------------------------------------
export async function getCourseLearning(
  studentId: string,
  courseSlug: string,
): Promise<CourseLearning | null> {
  if (!isSupabaseConfigured()) {
    const course = DEMO_COURSES.find((c) => c.slug === courseSlug);
    if (!course) return null;
    const modules = DEMO_MODULES.filter((m) => m.course_id === course.id).sort(
      (a, b) => a.display_order - b.display_order,
    );
    return {
      course,
      enrollment: demoEnrollments().find((e) => e.course_id === course.id) ?? null,
      modules: modules.map((module) => ({
        module,
        materials: DEMO_MATERIALS.filter((m) => m.module_id === module.id),
        videos: DEMO_VIDEOS.filter((v) => v.module_id === module.id),
        assignments: DEMO_ASSIGNMENTS.filter((a) => a.module_id === module.id),
        progress: DEMO_PROGRESS.find((p) => p.module_id === module.id) ?? null,
      })),
    };
  }

  try {
    const supabase = await createClient();
    const { data: courseRow } = await supabase
      .from("courses")
      .select("*, course_categories(name)")
      .eq("slug", courseSlug)
      .eq("status", "published")
      .maybeSingle();

    if (!courseRow) return null;

    const joined = (courseRow as { course_categories?: { name?: string } | null }).course_categories;
    const course: Course = { ...(courseRow as Course), category_name: joined?.name ?? null };

    const { data: enrollmentRow } = await supabase
      .from("enrollments")
      .select("*")
      .eq("student_id", studentId)
      .eq("course_id", course.id)
      .maybeSingle();

    const { data: modulesData } = await supabase
      .from("learning_modules")
      .select("*")
      .eq("course_id", course.id)
      .eq("is_published", true)
      .order("display_order");

    const modules = (modulesData ?? []) as LearningModule[];
    if (modules.length === 0) {
      return { course, enrollment: (enrollmentRow as Enrollment) ?? null, modules: [] };
    }

    const moduleIds = modules.map((m) => m.id);
    const [materialsRes, videosRes, assignmentsRes, progressRes] = await Promise.all([
      supabase.from("learning_materials").select("*").in("module_id", moduleIds).order("display_order"),
      supabase.from("videos").select("*").in("module_id", moduleIds).order("display_order"),
      supabase.from("assignments").select("*").in("module_id", moduleIds).eq("is_published", true),
      supabase.from("learning_progress").select("*").eq("student_id", studentId).in("module_id", moduleIds),
    ]);

    const materials = (materialsRes.data ?? []) as LearningMaterial[];
    const videos = (videosRes.data ?? []) as LearningVideo[];
    const assignments = (assignmentsRes.data ?? []) as Assignment[];
    const progress = (progressRes.data ?? []) as LearningProgress[];

    return {
      course,
      enrollment: (enrollmentRow as Enrollment) ?? null,
      modules: modules.map((module) => ({
        module,
        materials: materials.filter((m) => m.module_id === module.id),
        videos: videos.filter((v) => v.module_id === module.id),
        assignments: assignments.filter((a) => a.module_id === module.id),
        progress: progress.find((p) => p.module_id === module.id) ?? null,
      })),
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Tugas
// ---------------------------------------------------------------------------
export async function getStudentAssignments(
  studentId: string,
): Promise<AssignmentWithContext[]> {
  if (!isSupabaseConfigured()) {
    return DEMO_ASSIGNMENTS.map((assignment) => {
      const module = DEMO_MODULES.find((m) => m.id === assignment.module_id);
      const course = DEMO_COURSES.find((c) => c.id === module?.course_id);
      return {
        assignment,
        moduleTitle: module?.title ?? "",
        courseTitle: course?.title ?? "",
        courseSlug: course?.slug ?? "",
        submission: DEMO_SUBMISSIONS.find((s) => s.assignment_id === assignment.id) ?? null,
      };
    });
  }

  try {
    const supabase = await createClient();
    const { data: enrollments } = await supabase
      .from("enrollments")
      .select("course_id")
      .eq("student_id", studentId);

    const courseIds = (enrollments ?? []).map((e) => e.course_id);
    if (courseIds.length === 0) return [];

    const { data: modules } = await supabase
      .from("learning_modules")
      .select("*")
      .in("course_id", courseIds)
      .eq("is_published", true);

    const modulesData = (modules ?? []) as LearningModule[];
    const moduleIds = modulesData.map((m) => m.id);
    if (moduleIds.length === 0) return [];

    const [assignmentsRes, submissionsRes, coursesRes] = await Promise.all([
      supabase.from("assignments").select("*").in("module_id", moduleIds).eq("is_published", true),
      supabase.from("submissions").select("*").eq("student_id", studentId),
      supabase.from("courses").select("id, title, slug").in("id", courseIds),
    ]);

    const assignments = (assignmentsRes.data ?? []) as Assignment[];
    const submissions = (submissionsRes.data ?? []) as Submission[];
    const courses = (coursesRes.data ?? []) as { id: string; title: string; slug: string }[];

    return assignments.map((assignment) => {
      const module = modulesData.find((m) => m.id === assignment.module_id);
      const course = courses.find((c) => c.id === module?.course_id);
      return {
        assignment,
        moduleTitle: module?.title ?? "",
        courseTitle: course?.title ?? "",
        courseSlug: course?.slug ?? "",
        submission: submissions.find((s) => s.assignment_id === assignment.id) ?? null,
      };
    });
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Sertifikat
// ---------------------------------------------------------------------------
export async function getStudentCertificates(
  studentId: string,
): Promise<Certificate[]> {
  if (!isSupabaseConfigured()) return DEMO_CERTIFICATES;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("certificates")
      .select("*")
      .eq("student_id", studentId)
      .order("issued_at", { ascending: false });
    return (data ?? []) as Certificate[];
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Notifikasi
// ---------------------------------------------------------------------------
export async function getStudentNotifications(
  userId: string,
): Promise<AppNotification[]> {
  if (!isSupabaseConfigured()) return DEMO_NOTIFICATIONS;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("notifications")
      .select("*")
      .or(`user_id.eq.${userId},is_global.eq.true`)
      .order("created_at", { ascending: false });
    return (data ?? []) as AppNotification[];
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Statistik dashboard
// ---------------------------------------------------------------------------
export async function getStudentStats(studentId: string): Promise<StudentStats> {
  if (!isSupabaseConfigured()) {
    const modules = DEMO_MODULES.filter((m) =>
      DEMO_ENROLLMENTS.some((e) => e.course_id === m.course_id),
    );
    const assignmentIds = DEMO_ASSIGNMENTS.map((a) => a.id);
    return {
      activeCourses: DEMO_ENROLLMENTS.filter((e) => e.status === "active").length,
      modulesCompleted: DEMO_PROGRESS.filter(
        (p) => p.is_completed && modules.some((m) => m.id === p.module_id),
      ).length,
      pendingAssignments: assignmentIds.filter(
        (id) => !DEMO_SUBMISSIONS.some((s) => s.assignment_id === id && s.status !== "returned"),
      ).length,
      certificates: DEMO_CERTIFICATES.length,
    };
  }

  try {
    const supabase = await createClient();
    const [enrollRes, progressRes, certRes, assignmentsRes, submissionsRes] =
      await Promise.all([
        supabase.from("enrollments").select("*", { count: "exact", head: true }).eq("student_id", studentId).eq("status", "active"),
        supabase.from("learning_progress").select("*", { count: "exact", head: true }).eq("student_id", studentId).eq("is_completed", true),
        supabase.from("certificates").select("*", { count: "exact", head: true }).eq("student_id", studentId),
        supabase.from("submissions").select("*", { count: "exact", head: true }).eq("student_id", studentId),
        supabase.from("assignments").select("*", { count: "exact", head: true }),
      ]);

    const totalAssignments = assignmentsRes.count ?? 0;
    const submitted = submissionsRes.count ?? 0;

    return {
      activeCourses: enrollRes.count ?? 0,
      modulesCompleted: progressRes.count ?? 0,
      pendingAssignments: Math.max(totalAssignments - submitted, 0),
      certificates: certRes.count ?? 0,
    };
  } catch {
    return { activeCourses: 0, modulesCompleted: 0, pendingAssignments: 0, certificates: 0 };
  }
}
