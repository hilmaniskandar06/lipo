import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, GraduationCap, Layers } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getInstructorClasses } from "@/lib/data/instructor-data";

export default async function InstructorClassesPage() {
  const user = await requirePortalUser();

  if (
    user.role !== "instructor" &&
    user.role !== "admin" &&
    user.role !== "super_admin"
  ) {
    redirect("/portal");
  }

  const classes = await getInstructorClasses(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">Kelas Saya</h1>
        <p className="mt-1 text-sm text-slate-500">
          Daftar kelas yang Anda ampu beserta jumlah siswa dan modul.
        </p>
      </div>

      {classes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Anda belum ditugaskan pada kelas mana pun.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {classes.map((item) => (
            <Link
              key={item.course.id}
              href={`/portal/kelas/${item.course.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-gold-500/60 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-navy-900">
                {item.course.title}
              </h3>
              {item.course.short_description && (
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                  {item.course.short_description}
                </p>
              )}
              <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> {item.studentCount} siswa
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> {item.moduleCount} modul
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
