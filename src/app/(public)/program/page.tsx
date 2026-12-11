import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { getPublishedPrograms } from "@/lib/data/public-data";

export const metadata = {
  title: "Program",
};

export default async function ProgramPage() {
  const programs = await getPublishedPrograms();

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Katalog Program
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Program Pendidikan &amp; Pelatihan LIPO
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Pilihan program unggulan untuk penguasaan bahasa, persiapan studi
            internasional, dan akselerasi karier profesional.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        {programs.map((program) => (
          <div
            key={program.id}
            id={program.slug}
            className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:grid-cols-12"
          >
            <div className="flex h-48 items-center justify-center rounded-xl bg-navy-900 text-gold-500 md:col-span-4">
              {program.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={program.image_url}
                  alt={program.name}
                  className="h-full w-full rounded-xl object-cover"
                />
              ) : (
                <BookOpen className="h-12 w-12" />
              )}
            </div>
            <div className="space-y-3 md:col-span-8">
              <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-900">
                {program.category}
              </span>
              <h2 className="text-2xl font-bold text-navy-900">
                <Link
                  href={`/program/${program.slug}`}
                  className="transition hover:text-gold-600"
                >
                  {program.name}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {program.full_description ?? program.short_description}
              </p>
              {program.objectives && (
                <p className="text-xs text-slate-600">
                  <strong className="text-navy-900">Tujuan:</strong> {program.objectives}
                </p>
              )}
              {program.requirements && (
                <p className="text-xs text-slate-600">
                  <strong className="text-navy-900">Persyaratan:</strong> {program.requirements}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/program/${program.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800"
                >
                  Lihat Detail
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {program.registration_url && (
                  <a
                    href={program.registration_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-xs font-bold text-navy-950 hover:bg-gold-600 hover:text-white"
                  >
                    Daftar Program Ini
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
