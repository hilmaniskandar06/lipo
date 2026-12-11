import Link from "next/link";
import { BookOpen } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getEnrolledCourses } from "@/lib/data/portal-data";

export default async function PortalCoursesPage() {
  const user = await requirePortalUser();
  const courses = await getEnrolledCourses(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">Kursus Saya</h1>
        <p className="mt-1 text-sm text-slate-500">
          Daftar kursus yang Anda ikuti beserta progres belajarnya.
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Anda belum terdaftar pada kursus apa pun.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((item) => (
            <Link
              key={item.enrollment.id}
              href={`/portal/kursus/${item.course.slug}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-md"
            >
              <div className="flex h-40 items-center justify-center bg-navy-900/95 text-gold-500">
                {item.course.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.course.thumbnail_url}
                    alt={item.course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <BookOpen className="h-10 w-10 opacity-80" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                {item.course.category_name && (
                  <span className="text-xs font-bold text-gold-600">
                    {item.course.category_name}
                  </span>
                )}
                <h2 className="mt-1 text-base font-bold text-navy-900">
                  {item.course.title}
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {item.course.short_description ?? item.course.description}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {item.completedCount}/{item.moduleCount} modul
                    </span>
                    <span className="font-bold text-gold-600">
                      {item.progressPercent}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gold-500"
                      style={{ width: `${item.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
