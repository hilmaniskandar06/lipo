import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Bell,
  Users,
} from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import {
  getEnrolledCourses,
  getStudentAssignments,
  getStudentNotifications,
  getStudentStats,
} from "@/lib/data/portal-data";
import {
  getInstructorClasses,
  getInstructorStats,
  getSubmissionsToReview,
} from "@/lib/data/instructor-data";
import { formatDate } from "@/lib/portal/utils";

export default async function PortalDashboardPage() {
  const user = await requirePortalUser();

  if (user.role === "instructor") {
    return <InstructorDashboard userId={user.id} fullName={user.full_name} />;
  }

  return <StudentDashboard userId={user.id} fullName={user.full_name} />;
}

async function InstructorDashboard({
  userId,
  fullName,
}: {
  userId: string;
  fullName: string;
}) {
  const [stats, classes, submissions] = await Promise.all([
    getInstructorStats(userId),
    getInstructorClasses(userId),
    getSubmissionsToReview(userId),
  ]);

  const pending = submissions
    .filter((item) => item.submission.status === "submitted")
    .slice(0, 4);

  const statCards = [
    { label: "Kelas Aktif", value: stats.activeClasses, icon: BookOpen },
    { label: "Total Siswa", value: stats.totalStudents, icon: Users },
    { label: "Perlu Dikoreksi", value: stats.pendingReviews, icon: ClipboardCheck },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">
          Selamat datang, {fullName}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola kelas, pantau siswa, dan koreksi tugas dari satu tempat.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
              <card.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-2xl font-extrabold text-navy-900">
              {card.value}
            </p>
            <p className="text-xs font-semibold text-slate-500">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy-900">Kelas Saya</h2>
            <Link
              href="/portal/kelas"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
            >
              Semua Kelas <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {classes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
              Anda belum ditugaskan pada kelas mana pun.
            </div>
          ) : (
            classes.slice(0, 3).map((item) => (
              <Link
                key={item.course.id}
                href={`/portal/kelas/${item.course.slug}`}
                className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
              >
                <h3 className="text-sm font-bold text-navy-900">
                  {item.course.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {item.studentCount} siswa terdaftar &middot; {item.moduleCount} modul
                </p>
              </Link>
            ))
          )}
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy-900">Perlu Dikoreksi</h2>
            <Link
              href="/portal/koreksi"
              className="text-xs font-semibold text-gold-600 hover:underline"
            >
              Lihat
            </Link>
          </div>
          {pending.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
              Tidak ada tugas yang menunggu koreksi.
            </div>
          ) : (
            <ul className="space-y-2">
              {pending.map((item) => (
                <li
                  key={item.submission.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <p className="text-sm font-semibold text-navy-900">
                    {item.assignmentTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.studentName} &middot; {item.courseTitle}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

async function StudentDashboard({
  userId,
  fullName,
}: {
  userId: string;
  fullName: string;
}) {
  const [stats, courses, assignments, notifications] = await Promise.all([
    getStudentStats(userId),
    getEnrolledCourses(userId),
    getStudentAssignments(userId),
    getStudentNotifications(userId),
  ]);

  const pending = assignments.filter((item) => !item.submission).slice(0, 4);
  const recentNotifications = notifications.slice(0, 4);

  const statCards = [
    { label: "Kursus Aktif", value: stats.activeCourses, icon: BookOpen },
    { label: "Modul Selesai", value: stats.modulesCompleted, icon: CheckCircle2 },
    { label: "Tugas Menunggu", value: stats.pendingAssignments, icon: ClipboardList },
    { label: "Sertifikat", value: stats.certificates, icon: Award },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">
          Selamat datang, {fullName}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Pantau progres belajar, tugas, dan sertifikat Anda dalam satu tempat.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
              <card.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-2xl font-extrabold text-navy-900">
              {card.value}
            </p>
            <p className="text-xs font-semibold text-slate-500">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy-900">Lanjutkan Belajar</h2>
            <Link
              href="/portal/kursus"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
            >
              Semua Kursus <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
              Anda belum terdaftar pada kursus apa pun.
            </div>
          ) : (
            courses.slice(0, 3).map((item) => (
              <Link
                key={item.enrollment.id}
                href={`/portal/kursus/${item.course.slug}`}
                className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">
                      {item.course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.completedCount} dari {item.moduleCount} modul selesai
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-gold-600">
                    {item.progressPercent}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gold-500"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="space-y-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy-900">Tugas Menunggu</h2>
              <Link
                href="/portal/tugas"
                className="text-xs font-semibold text-gold-600 hover:underline"
              >
                Lihat
              </Link>
            </div>
            {pending.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
                Tidak ada tugas yang menunggu.
              </div>
            ) : (
              <ul className="space-y-2">
                {pending.map((item) => (
                  <li
                    key={item.assignment.id}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="text-sm font-semibold text-navy-900">
                      {item.assignment.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.courseTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Tenggat: {formatDate(item.assignment.due_date)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy-900">Notifikasi</h2>
              <Link
                href="/portal/notifikasi"
                className="text-xs font-semibold text-gold-600 hover:underline"
              >
                Lihat
              </Link>
            </div>
            {recentNotifications.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
                Belum ada notifikasi.
              </div>
            ) : (
              <ul className="space-y-2">
                {recentNotifications.map((note) => (
                  <li
                    key={note.id}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <Bell className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-sm font-semibold text-navy-900">
                        {note.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {note.message}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
