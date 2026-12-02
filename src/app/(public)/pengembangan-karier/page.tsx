import Link from "next/link";
import { ContentSections } from "@/components/public/ContentSections";
import { getWebsitePageBySlug } from "@/lib/data/public-data";

export const metadata = {
  title: "Pengembangan Karier",
};

export default async function PengembanganKarierPage() {
  const page = await getWebsitePageBySlug("pengembangan-karier");
  const subtitle = page?.content.subtitle;
  const sections = page?.content.sections ?? [];

  return (
    <div className="bg-white">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Kesiapan Kerja
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Pengembangan Karier &amp; Keterampilan Profesional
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
            href="/program"
            className="inline-flex items-center rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Lihat Program Karier
          </Link>
        </div>
      </section>
    </div>
  );
}
