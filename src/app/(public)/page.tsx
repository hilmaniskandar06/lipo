import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe2,
  GraduationCap,
  MapPin,
  Newspaper,
  PhoneCall,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { getPublicHomeData } from "@/lib/data/public-data";

export default async function HomePage() {
  const {
    identity,
    banners,
    programs,
    scholarships,
    awardees,
    partnerSchools,
    mediaPartners,
    corporatePartners,
    universityPartners,
    articles,
    externalLinks,
  } = await getPublicHomeData();

  const registerLink = externalLinks.register_cta;
  const featuredScholarship = scholarships[0];

  return (
    <div>
      {/* Promotional Banner (Opsional dari Admin) */}
      {banners.length > 0 && (
        <div className="bg-gold-500 px-4 py-2.5 text-center text-xs font-semibold text-navy-950 sm:text-sm">
          <span>{banners[0].title}</span>
          {banners[0].subtitle && (
            <span className="ml-2 font-normal">— {banners[0].subtitle}</span>
          )}
          {banners[0].cta_url && banners[0].cta_label && (
            <a
              href={banners[0].cta_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 underline font-bold"
            >
              {banners[0].cta_label}
            </a>
          )}
        </div>
      )}

      {/* A. Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-800 px-4 py-1.5 text-xs font-semibold text-gold-500">
              <Sparkles className="h-3.5 w-3.5" />
              {identity.meaning}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {identity.tagline.replace("Lead Tomorrow.", "")}{" "}
              <span className="text-gold-500">Lead Tomorrow.</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {identity.brand_name} adalah ekosistem pendidikan digital
              terintegrasi di Indonesia yang menghadirkan pelatihan bahasa asing,
              pengembangan keterampilan profesional, program beasiswa, dan jalur
              pendidikan internasional.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {registerLink?.is_active && (
                <a
                  href={registerLink.url}
                  target={registerLink.open_in_new_tab ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-600 hover:text-white"
                >
                  {registerLink.label}
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <Link
                href="/program"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-500 bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-gold-500"
              >
                Jelajahi Program
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 px-5 py-3.5 text-sm font-semibold text-gold-500 transition hover:bg-navy-800"
              >
                Portal Siswa
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-navy-700 bg-navy-800/80 p-8 shadow-xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                    Ekosistem Terpadu
                  </p>
                  <h2 className="text-lg font-bold text-white">
                    {identity.brand_name}
                  </h2>
                </div>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-200">
                {[
                  "Pelatihan Bahasa Asing & Sertifikasi Global",
                  "Pendampingan Beasiswa & Studi Luar Negeri",
                  "Pengembangan Keterampilan & Kesiapan Karier",
                  "Portal Belajar Digital (LMS) Terintegrasi",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* B. Tentang LIPO */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Tentang LIPO Global Edukasi
              </span>
              <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Membangun Generasi Unggul dengan Standar Pendidikan Global
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Berlandaskan empat pilar utama—<strong>Learning, Innovation,
                Progress, dan Opportunity</strong>—LIPO Global Edukasi berkomitmen
                mengembangkan potensi pelajar dan profesional Indonesia melalui
                kurikulum relevan, mentor berpengalaman, serta jaringan mitra
                pendidikan dan industri internasional.
              </p>
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-600"
              >
                Pelajari Profil Institusi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {[
                { label: "Visi", desc: "Menjadi ekosistem pendidikan non-formal dan global terdepan di Indonesia." },
                { label: "Misi", desc: "Membuka akses pelatihan bahasa, keterampilan karier, dan beasiswa internasional." },
                { label: "Inovasi", desc: "Pembelajaran terpadu berbasis teknologi Portal Siswa dan pendampingan personal." },
                { label: "Peluang", desc: "Menghubungkan talenta Indonesia ke universitas dan korporasi mitra dunia." },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-slate-200 bg-surface-muted p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    {card.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Program Unggulan */}
      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Program Unggulan
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-navy-900">
                Program Pendidikan &amp; Pelatihan
              </h2>
            </div>
            <Link
              href="/program"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600"
            >
              Lihat Semua Program
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <div
                key={program.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-navy-900/95 text-gold-500">
                  {program.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={program.image_url}
                      alt={program.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BookOpen className="h-12 w-12 opacity-80" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-900">
                    {program.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-navy-900">
                    {program.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {program.short_description}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={`/program#${program.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-gold-600"
                    >
                      Detail Program
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {program.registration_url && (
                      <a
                        href={program.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                      >
                        Daftar
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Section Beasiswa & Penerima Beasiswa (Awardees) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 1. Informasi Beasiswa */}
          {featuredScholarship && (
            <div className="rounded-3xl border border-navy-800/15 bg-navy-900 p-8 text-white sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 px-3.5 py-1 text-xs font-bold text-gold-500">
                    <Award className="h-4 w-4" />
                    Informasi Beasiswa Resmi
                  </span>
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {featuredScholarship.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {featuredScholarship.description}
                  </p>
                  {featuredScholarship.coverage_benefits && (
                    <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <strong className="text-gold-500">Cakupan &amp; Manfaat:</strong>{" "}
                      {featuredScholarship.coverage_benefits}
                    </p>
                  )}
                  {featuredScholarship.important_dates && (
                    <div className="inline-flex items-center gap-2 rounded-xl bg-navy-800 px-4 py-2 text-xs text-slate-200">
                      <Calendar className="h-4 w-4 text-gold-500" />
                      <span>{featuredScholarship.important_dates}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-3 lg:col-span-4">
                  <Link
                    href={`/beasiswa/${featuredScholarship.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-sm font-bold text-navy-950 transition hover:bg-gold-600 hover:text-white"
                  >
                    Lihat Detail &amp; Persyaratan
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {featuredScholarship.registration_url && (
                    <a
                      href={featuredScholarship.registration_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-500 px-5 py-3 text-sm font-semibold text-white transition hover:border-gold-500"
                    >
                      Daftar Beasiswa
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. Penerima Beasiswa (Scholarship Awardees) */}
          <div>
            <div className="mb-8 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Penerima Beasiswa
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
                Jejak Prestasi Awardee LIPO Global Edukasi
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {awardees.map((awardee) => (
                <div
                  key={awardee.id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-surface-muted p-5 shadow-xs"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy-900 text-gold-500">
                    {awardee.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={awardee.photo_url}
                        alt={awardee.full_name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <GraduationCap className="h-7 w-7" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-bold text-navy-900">
                      {awardee.full_name}
                    </h4>
                    <p className="mt-0.5 truncate text-xs text-slate-600">
                      Asal: {awardee.school_origin}
                    </p>
                    <p className="mt-1 truncate text-xs font-semibold text-gold-600">
                      {awardee.receiving_university}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. Sekolah Mitra */}
      <section className="bg-surface-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Sekolah Mitra
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Jaringan Sekolah Mitra Resmi
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerSchools.map((school) => (
              <div
                key={school.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex h-36 items-center justify-center bg-navy-900/90 text-gold-500">
                  {school.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={school.photo_url}
                      alt={school.school_name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <School className="h-10 w-10" />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-navy-900">
                    {school.school_name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-gold-600" />
                    {school.city_regency}, {school.province}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F, G, H: Media Partner, Mitra Korporasi, Universitas Mitra */}
      <section className="bg-white py-16 space-y-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* F. Media Partner */}
          <div>
            <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-500">
              Media Partner Nasional
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {mediaPartners.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-surface-muted p-4 text-center"
                >
                  {m.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.logo_url} alt={m.media_name} className="h-10 object-contain" />
                  ) : (
                    <Newspaper className="h-7 w-7 text-navy-900" />
                  )}
                  <span className="mt-2 text-xs font-semibold text-navy-900">
                    {m.media_name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* G. Mitra Korporasi */}
          <div>
            <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-500">
              Mitra Korporasi &amp; Industri
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {corporatePartners.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-surface-muted p-4 text-center"
                >
                  {c.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo_url} alt={c.company_name} className="h-10 object-contain" />
                  ) : (
                    <Building2 className="h-7 w-7 text-navy-900" />
                  )}
                  <span className="mt-2 text-xs font-semibold text-navy-900">
                    {c.company_name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* H. Universitas Mitra */}
          <div>
            <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-500">
              Universitas Mitra Internasional
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {universityPartners.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-surface-muted p-4 text-center"
                >
                  {u.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={u.logo_url} alt={u.university_name} className="h-10 object-contain" />
                  ) : (
                    <Globe2 className="h-7 w-7 text-navy-900" />
                  )}
                  <span className="mt-2 text-xs font-semibold text-navy-900">
                    {u.university_name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Mengapa Memilih LIPO */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
              Keunggulan Kami
            </span>
            <h2 className="mt-1 text-3xl font-extrabold">
              Mengapa Memilih LIPO Global Edukasi?
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Kurikulum Terstandar Internasional",
                desc: "Materi disusun sesuai kebutuhan sertifikasi bahasa, universitas tujuan, dan kompetensi industri modern.",
              },
              {
                icon: Users,
                title: "Mentor & Instruktur Berpengalaman",
                desc: "Dibimbing langsung oleh praktisi pendidikan, alumni luar negeri, dan instruktur bersertifikat.",
              },
              {
                icon: BookOpen,
                title: "Portal Belajar Digital Terpadu",
                desc: "Siswa mendapatkan akses penuh ke materi, video pembelajaran, tugas, progres, dan sertifikat online.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-navy-700 bg-navy-800/70 p-6"
              >
                <item.icon className="h-8 w-8 text-gold-500" />
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Berita & Artikel Terbaru */}
      <section className="bg-surface-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Berita &amp; Artikel
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
                Informasi &amp; Pembaruan Terbaru
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600"
            >
              Semua Artikel
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/berita/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="flex h-40 items-center justify-center bg-navy-900/90 text-gold-500">
                  {article.cover_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.cover_image_url}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Newspaper className="h-10 w-10 opacity-80" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-gold-600">
                    {article.category_name ?? "Informasi"}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-navy-900 group-hover:text-navy-700">
                    {article.title}
                  </h3>
                  {article.excerpt && (
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* K. Kontak & Ajakan Bertindak */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-surface-muted p-8 sm:p-12">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Siap Memulai Perjalanan Pendidikan Global Anda?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Konsultasikan pilihan program pelatihan bahasa, persiapan beasiswa,
              atau jalur studi internasional bersama tim LIPO Global Edukasi.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {registerLink?.is_active && (
                <a
                  href={registerLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 transition hover:bg-gold-600 hover:text-white"
                >
                  {registerLink.label}
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <Link
                href="/hubungi-kami"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                <PhoneCall className="h-4 w-4" />
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
