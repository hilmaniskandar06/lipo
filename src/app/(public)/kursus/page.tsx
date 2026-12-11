import Link from "next/link";
import { BookOpen, Clock, Layers } from "lucide-react";
import { getPublishedCourses } from "@/lib/data/public-data";

export const metadata = {
  title: "Kursus",
};

export default async function KursusPage() {
  const courses = await getPublishedCourses();

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Katalog Kursus
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Kursus &amp; Materi Pelatihan
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Kelas terstruktur lengkap dengan modul, video pembelajaran, tugas,
            dan sertifikat resmi melalui Portal Siswa LIPO.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                <BookOpen className="h-6 w-6" />
              </div>
              {course.category_name && (
                <span className="text-xs font-bold text-gold-600">
                  {course.category_name}
                </span>
              )}
              <h2 className="mt-1 text-lg font-bold text-navy-900">
                <Link
                  href={`/kursus/${course.slug}`}
                  className="transition hover:text-gold-600"
                >
                  {course.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">
                {course.short_description ?? course.description}
              </p>
              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {course.level && (
                  <p className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-navy-900" />
                    Level: {course.level}
                  </p>
                )}
                {course.schedule_info && (
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-navy-900" />
                    Jadwal: {course.schedule_info}
                  </p>
                )}
              </div>
              <Link
                href={`/kursus/${course.slug}`}
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Lihat Detail Kursus
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
