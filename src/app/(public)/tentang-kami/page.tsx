import { ContentSections } from "@/components/public/ContentSections";
import { getWebsitePageBySlug } from "@/lib/data/public-data";

export const metadata = {
  title: "Tentang Kami",
};

export default async function TentangKamiPage() {
  const page = await getWebsitePageBySlug("tentang-kami");
  const subtitle = page?.content.subtitle;
  const sections = page?.content.sections ?? [];

  return (
    <div className="bg-white">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Profil Institusi
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Tentang LIPO Global Edukasi
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ContentSections sections={sections} />
      </section>
    </div>
  );
}
