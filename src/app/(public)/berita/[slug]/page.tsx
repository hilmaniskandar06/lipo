import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getArticleBySlug } from "@/lib/data/public-data";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Berita &amp; Artikel
        </Link>

        <div className="mt-6 space-y-3">
          <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-900">
            {article.category_name ?? "Informasi"}
          </span>
          <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {article.title}
          </h1>
          {article.published_at && (
            <p className="text-xs text-slate-500">
              Diterbitkan:{" "}
              {new Date(article.published_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
        </div>

        <div className="mt-8 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
          {article.content}
        </div>
      </div>
    </div>
  );
}
