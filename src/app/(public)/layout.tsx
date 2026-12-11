import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteChrome } from "@/lib/data/public-data";

// Halaman publik mengambil data dinamis dari Supabase (cookie). Karena Cache
// Components aktif, segmen ini diizinkan memblokir di server (bukan prerender).
export const instant = false;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const chrome = await getSiteChrome();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        identity={chrome.identity}
        items={chrome.headerNav}
        externalLinks={chrome.externalLinks}
      />
      <main className="flex-1">{children}</main>
      <Footer
        identity={chrome.identity}
        items={chrome.footerNav}
        externalLinks={chrome.externalLinks}
        socialLinks={chrome.socialLinks}
      />
    </div>
  );
}
