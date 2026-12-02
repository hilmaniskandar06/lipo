import Link from "next/link";
import { ContentSections } from "@/components/public/ContentSections";
import { getWebsitePageBySlug } from "@/lib/data/public-data";

export const metadata = {
  title: "Pendidikan Internasional",
};

export default async function PendidikanInternasionalPage() {
  const page = await getWebsitePageBySlug("pendidikan-internasional");
  const subtitle = page?.content.subtitle;
  const sections = page?.content.sections ?? [];

  return (
    <div className="bg-white">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Jalur Global
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Pendidikan Internasional
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ContentSections sections={sections} />

        <div className="mt-10 text-center">
          <Link
            href="/hubungi-kami"
            className="inline-flex items-center rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 hover:bg-gold-600 hover:text-white"
          >
            Konsultasi Studi Luar Negeri
          </Link>
        </div>
      </section>
    </div>
  );
}
