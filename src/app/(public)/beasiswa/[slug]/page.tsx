import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Calendar, CheckCircle2, ExternalLink } from "lucide-react";
import { getScholarshipBySlug } from "@/lib/data/public-data";

export default async function ScholarshipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scholarship = await getScholarshipBySlug(slug);

  if (!scholarship) {
    notFound();
  }

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-500 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Beranda
          </Link>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-500">
            <Award className="h-4 w-4" />
            Detail Program Beasiswa
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {scholarship.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {scholarship.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        {scholarship.announcements && (
          <div className="rounded-2xl border border-gold-500/40 bg-gold-100/70 p-5 text-sm text-navy-900">
            <strong>Pengumuman:</strong> {scholarship.announcements}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">
              Cakupan &amp; Manfaat Beasiswa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {scholarship.coverage_benefits ?? "Informasi manfaat tersedia pada panduan resmi."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <Calendar className="h-5 w-5 text-gold-600" />
              Periode &amp; Tanggal Penting
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {scholarship.important_dates ??
                `${scholarship.registration_start ?? "-"} s/d ${scholarship.registration_end ?? "-"}`}
            </p>
          </div>
        </div>

        {scholarship.requirements && scholarship.requirements.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">
              Persyaratan Pendaftaran
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {scholarship.requirements.map((req) => (
                <li key={req.id} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{req.requirement_text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {scholarship.terms_conditions && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">
              Syarat &amp; Ketentuan
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {scholarship.terms_conditions}
            </p>
          </div>
        )}

        {scholarship.application_procedures && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-navy-900">
              Prosedur Pendaftaran
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {scholarship.application_procedures}
            </p>
          </div>
        )}

        {scholarship.registration_url && (
          <div className="pt-2">
            <a
              href={scholarship.registration_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-600 hover:text-white"
            >
              Daftar Beasiswa Sekarang
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
