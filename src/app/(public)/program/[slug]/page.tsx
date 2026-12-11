import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Target,
  ClipboardList,
} from "lucide-react";
import { getProgramBySlug, getPublishedPrograms } from "@/lib/data/public-data";

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const others = (await getPublishedPrograms())
    .filter((item) => item.slug !== program.slug)
    .slice(0, 3);

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/program"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-500 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Katalog Program
          </Link>
          <span className="mt-4 inline-block rounded-full bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-500">
            {program.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            {program.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {program.short_description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex h-64 items-center justify-center bg-navy-900/95 text-gold-500">
            {program.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={program.image_url}
                alt={program.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <BookOpen className="h-14 w-14 opacity-80" />
            )}
          </div>
        </div>

        {program.full_description && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">Deskripsi Program</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {program.full_description}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {program.objectives && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                <Target className="h-5 w-5 text-gold-600" />
                Tujuan Program
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {program.objectives
                  .split(/\r?\n|;/)
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{line}</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {program.requirements && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                <ClipboardList className="h-5 w-5 text-gold-600" />
                Persyaratan
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {program.requirements
                  .split(/\r?\n|;/)
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{line}</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>

        {program.registration_url && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <h2 className="text-lg font-bold text-navy-900">
              Tertarik mengikuti program ini?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Lengkapi pendaftaran melalui formulir resmi LIPO Global Edukasi.
            </p>
            <a
              href={program.registration_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-600 hover:text-white"
            >
              Daftar Program Ini
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}

        {others.length > 0 && (
          <div>
            <h2 className="mb-4 text-lg font-bold text-navy-900">
              Program Lainnya
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/program/${item.slug}`}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
                >
                  <span className="inline-block w-fit rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-900">
                    {item.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-navy-900">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.short_description}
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
