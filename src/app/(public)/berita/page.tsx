import Link from "next/link";
import { Newspaper, Search } from "lucide-react";
import { getPublishedArticles } from "@/lib/data/public-data";

export const metadata = {
  title: "Berita & Artikel",
};

export default async function BeritaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  const articles = await getPublishedArticles();

  const filtered = query
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          (a.excerpt ?? "").toLowerCase().includes(query) ||
          (a.category_name ?? "").toLowerCase().includes(query)
      )
    : articles;

  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Publikasi Resmi
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Berita &amp; Artikel Edukasi
          </h1>
          <form method="GET" className="mt-6 flex max-w-md gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                name="q"
                defaultValue={q ?? ""}
                placeholder="Cari artikel atau topik..."
                className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950"
            >
              Cari
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Tidak ada artikel yang sesuai dengan pencarian Anda.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filtered.map((article) => (
              <Link
                key={article.id}
                href={`/berita/${article.slug}`}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-navy-900 text-gold-500">
                  {article.cover_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.cover_image_url}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Newspaper className="h-10 w-10" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-gold-600">
                    {article.category_name ?? "Informasi"}
                  </span>
                  <h2 className="mt-1.5 text-base font-bold text-navy-900">
                    {article.title}
                  </h2>
                  {article.excerpt && (
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
