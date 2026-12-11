import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Users } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import {
  getClassStudents,
  getInstructorClasses,
} from "@/lib/data/instructor-data";
import { formatDate } from "@/lib/portal/utils";

const ENROLLMENT_STATUS_LABELS: Record<string, string> = {
  active: "Aktif",
  completed: "Selesai",
  suspended: "Ditangguhkan",
};

export default async function InstructorClassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requirePortalUser();

  if (
    user.role !== "instructor" &&
    user.role !== "admin" &&
    user.role !== "super_admin"
  ) {
    redirect("/portal");
  }

  const classes = await getInstructorClasses(user.id);
  const current = classes.find((item) => item.course.slug === slug);
  if (!current) notFound();

  const students = await getClassStudents(current.course.id);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/portal/kelas"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Kelas Saya
        </Link>
        <h1 className="mt-3 text-xl font-bold text-navy-900 sm:text-2xl">
          {current.course.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {current.studentCount} siswa terdaftar &middot; {current.moduleCount} modul
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
          <Users className="h-4 w-4 text-gold-600" />
          <h2 className="text-sm font-bold text-navy-900">Daftar Siswa</h2>
        </div>

        {students.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            Belum ada siswa yang terdaftar pada kelas ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3 font-semibold">Nama</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Terdaftar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((item) => (
                  <tr key={item.enrollment.id}>
                    <td className="px-5 py-3 font-medium text-navy-900">
                      {item.studentName}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {item.studentEmail || "-"}
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {ENROLLMENT_STATUS_LABELS[item.enrollment.status] ??
                        item.enrollment.status}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(item.enrollment.enrolled_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
