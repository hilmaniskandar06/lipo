import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, Layers, GraduationCap } from "lucide-react";
import { getCourseBySlug, getPublishedCourses } from "@/lib/data/public-data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const others = (await getPublishedCourses())
    .filter((item) => item.slug !== course.slug)
    .slice(0, 3);

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/kursus"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-500 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Katalog Kursus
          </Link>
          {course.category_name && (
            <span className="mt-4 inline-block rounded-full bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-500">
              {course.category_name}
            </span>
          )}
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            {course.title}
          </h1>
          {course.short_description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {course.short_description}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex h-64 items-center justify-center bg-navy-900/95 text-gold-500">
            {course.thumbnail_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={course.thumbnail_url}
                alt={course.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <BookOpen className="h-14 w-14 opacity-80" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Layers className="h-5 w-5 text-gold-600" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Level
            </p>
            <p className="text-sm font-bold text-navy-900">
              {course.level ?? "Semua Level"}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Clock className="h-5 w-5 text-gold-600" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Jadwal
            </p>
            <p className="text-sm font-bold text-navy-900">
              {course.schedule_info ?? "Menyesuaikan"}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <GraduationCap className="h-5 w-5 text-gold-600" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Metode
            </p>
            <p className="text-sm font-bold text-navy-900">Portal Siswa (LMS)</p>
          </div>
        </div>

        {course.description && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">Deskripsi Kursus</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {course.description}
            </p>
          </div>
        )}

        <div className="rounded-2xl border border-navy-800/15 bg-navy-900 p-6 text-center text-white">
          <h2 className="text-lg font-bold">Akses materi melalui Portal Siswa</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Modul, video pembelajaran, tugas, progres belajar, dan sertifikat
            tersedia setelah Anda masuk ke Portal Siswa LIPO.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 hover:bg-gold-600 hover:text-white"
          >
            Masuk ke Portal Siswa
          </Link>
        </div>

        {others.length > 0 && (
          <div>
            <h2 className="mb-4 text-lg font-bold text-navy-900">Kursus Lainnya</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/kursus/${item.slug}`}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
                >
                  {item.category_name && (
                    <span className="text-xs font-bold text-gold-600">
                      {item.category_name}
                    </span>
                  )}
                  <h3 className="mt-1 text-base font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.short_description ?? item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
