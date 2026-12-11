import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { DEFAULT_COURSES } from "@/lib/data/public-data";
import type { Course, Enrollment, Submission } from "@/types/database";

export interface InstructorClass {
  course: Course;
  studentCount: number;
  moduleCount: number;
}

export interface ClassStudent {
  enrollment: Enrollment;
  studentName: string;
  studentEmail: string;
}

export interface SubmissionToReview {
  submission: Submission;
  assignmentTitle: string;
  courseTitle: string;
  studentName: string;
  maxScore: number;
}

export interface InstructorStats {
  activeClasses: number;
  totalStudents: number;
  pendingReviews: number;
}

const DEMO_CLASSES: InstructorClass[] = [
  { course: DEFAULT_COURSES[0], studentCount: 12, moduleCount: 3 },
  { course: DEFAULT_COURSES[1], studentCount: 8, moduleCount: 2 },
];

const DEMO_CLASS_STUDENTS: ClassStudent[] = [
  { enrollment: { id: "e-1", student_id: "s-1", course_id: DEFAULT_COURSES[0].id, status: "active", enrolled_at: "2026-11-01T08:00:00Z", completed_at: null }, studentName: "Nadia Putri Maharani", studentEmail: "nadia@example.com" },
  { enrollment: { id: "e-2", student_id: "s-2", course_id: DEFAULT_COURSES[0].id, status: "active", enrolled_at: "2026-11-02T08:00:00Z", completed_at: null }, studentName: "Raka Pratama Wijaya", studentEmail: "raka@example.com" },
  { enrollment: { id: "e-3", student_id: "s-3", course_id: DEFAULT_COURSES[0].id, status: "completed", enrolled_at: "2026-10-20T08:00:00Z", completed_at: "2026-12-01T08:00:00Z" }, studentName: "Aulia Rahmawati", studentEmail: "aulia@example.com" },
];

const DEMO_SUBMISSIONS_TO_REVIEW: SubmissionToReview[] = [
  {
    submission: { id: "sub-r1", assignment_id: "asg-1", student_id: "s-1", file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", notes: "Esai Writing Task 2 terlampir.", status: "submitted", score: null, feedback: null, submitted_at: "2026-12-09T10:00:00Z", reviewed_at: null },
    assignmentTitle: "Esai Writing Task 2",
    courseTitle: DEFAULT_COURSES[0].title,
    studentName: "Nadia Putri Maharani",
    maxScore: 100,
  },
  {
    submission: { id: "sub-r2", assignment_id: "asg-3", student_id: "s-3", file_url: null, notes: "Catatan hasil simulasi wawancara.", status: "submitted", score: null, feedback: null, submitted_at: "2026-12-10T09:30:00Z", reviewed_at: null },
    assignmentTitle: "Latihan Wawancara (Berpasangan)",
    courseTitle: DEFAULT_COURSES[2].title,
    studentName: "Aulia Rahmawati",
    maxScore: 100,
  },
];

async function getInstructorRowId(userId: string): Promise<string | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("instructors")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();
    return data?.id ?? null;
  } catch {
    return null;
  }
}

export async function getInstructorClasses(
  instructorUserId: string,
): Promise<InstructorClass[]> {
  if (!isSupabaseConfigured()) return DEMO_CLASSES;

  try {
    const instructorId = await getInstructorRowId(instructorUserId);
    if (!instructorId) return [];

    const supabase = await createClient();
    const { data: courses } = await supabase
      .from("courses")
      .select("*, course_categories(name)")
      .eq("instructor_id", instructorId)
      .order("title");

    if (!courses?.length) return [];

    const mapped = (courses as Record<string, unknown>[]).map((row) => {
      const joined = (row as { course_categories?: { name?: string } | null })
        .course_categories;
      return { ...(row as unknown as Course), category_name: joined?.name ?? null };
    });

    return await Promise.all(
      mapped.map(async (course) => {
        const [students, modules] = await Promise.all([
          supabase
            .from("enrollments")
            .select("*", { count: "exact", head: true })
            .eq("course_id", course.id),
          supabase
            .from("learning_modules")
            .select("*", { count: "exact", head: true })
            .eq("course_id", course.id),
        ]);
        return {
          course,
          studentCount: students.count ?? 0,
          moduleCount: modules.count ?? 0,
        };
      }),
    );
  } catch {
    return [];
  }
}

export async function getClassStudents(
  courseId: string,
): Promise<ClassStudent[]> {
  if (!isSupabaseConfigured()) {
    return DEMO_CLASS_STUDENTS.filter(
      (item) => item.enrollment.course_id === courseId,
    );
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("enrollments")
      .select("id, student_id, course_id, status, enrolled_at, completed_at, users(full_name, email)")
      .eq("course_id", courseId)
      .order("enrolled_at", { ascending: false });

    return (data ?? []).map((row) => {
      const record = row as unknown as Enrollment & {
        users?: { full_name?: string; email?: string } | null;
      };
      const { users, ...enrollment } = record;
      return {
        enrollment: enrollment as Enrollment,
        studentName: users?.full_name ?? "Siswa",
        studentEmail: users?.email ?? "",
      };
    });
  } catch {
    return [];
  }
}

export async function getSubmissionsToReview(
  instructorUserId: string,
): Promise<SubmissionToReview[]> {
  if (!isSupabaseConfigured()) return DEMO_SUBMISSIONS_TO_REVIEW;

  try {
    const instructorId = await getInstructorRowId(instructorUserId);
    if (!instructorId) return [];

    const supabase = await createClient();

    const { data: courses } = await supabase
      .from("courses")
      .select("id, title")
      .eq("instructor_id", instructorId);

    if (!courses?.length) return [];

    const courseTitles = new Map(courses.map((c) => [c.id, c.title]));
    const courseIds = courses.map((c) => c.id);

    const { data: modules } = await supabase
      .from("learning_modules")
      .select("id, course_id")
      .in("course_id", courseIds);

    if (!modules?.length) return [];

    const moduleCourse = new Map(modules.map((m) => [m.id, m.course_id]));
    const moduleIds = modules.map((m) => m.id);

    const { data: assignments } = await supabase
      .from("assignments")
      .select("id, title, max_score, module_id")
      .in("module_id", moduleIds);

    if (!assignments?.length) return [];

    const assignmentMap = new Map(
      assignments.map((a) => [
        a.id,
        { title: a.title, maxScore: a.max_score, moduleId: a.module_id },
      ]),
    );
    const assignmentIds = assignments.map((a) => a.id);

    const { data: submissions } = await supabase
      .from("submissions")
      .select("id, assignment_id, student_id, file_url, notes, status, score, feedback, submitted_at, reviewed_at, users(full_name)")
      .in("assignment_id", assignmentIds)
      .order("submitted_at", { ascending: false });

    return (submissions ?? []).map((row) => {
      const record = row as unknown as Submission & {
        users?: { full_name?: string } | null;
      };
      const { users, ...submission } = record;
      const assignment = assignmentMap.get(submission.assignment_id);
      const courseId = assignment ? moduleCourse.get(assignment.moduleId) : null;
      return {
        submission: submission as Submission,
        assignmentTitle: assignment?.title ?? "Tugas",
        courseTitle: courseId ? courseTitles.get(courseId) ?? "Kursus" : "Kursus",
        studentName: users?.full_name ?? "Siswa",
        maxScore: assignment?.maxScore ?? 100,
      };
    });
  } catch {
    return [];
  }
}

export async function getInstructorStats(
  instructorUserId: string,
): Promise<InstructorStats> {
  if (!isSupabaseConfigured()) {
    const totalStudents = DEMO_CLASSES.reduce(
      (acc, item) => acc + item.studentCount,
      0,
    );
    return {
      activeClasses: DEMO_CLASSES.length,
      totalStudents,
      pendingReviews: DEMO_SUBMISSIONS_TO_REVIEW.filter(
        (item) => item.submission.status === "submitted",
      ).length,
    };
  }

  try {
    const [classes, submissions] = await Promise.all([
      getInstructorClasses(instructorUserId),
      getSubmissionsToReview(instructorUserId),
    ]);

    return {
      activeClasses: classes.length,
      totalStudents: classes.reduce((acc, item) => acc + item.studentCount, 0),
      pendingReviews: submissions.filter(
        (item) => item.submission.status === "submitted",
      ).length,
    };
  } catch {
    return { activeClasses: 0, totalStudents: 0, pendingReviews: 0 };
  }
}
