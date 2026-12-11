import Link from "next/link";
import { HelpCircle, Mail, MessageCircle } from "lucide-react";

const FAQS = [
  {
    q: "Bagaimana cara mengakses materi kursus?",
    a: "Buka menu Kursus Saya, lalu pilih kursus yang ingin dipelajari. Seluruh modul, materi, video, dan tugas akan tampil pada halaman kursus tersebut.",
  },
  {
    q: "Bagaimana cara mengumpulkan tugas?",
    a: "Pada halaman Kursus atau menu Tugas, tempel tautan berkas tugas (misalnya Google Drive) dan tambahkan catatan bila perlu, lalu tekan Kumpulkan Tugas.",
  },
  {
    q: "Kapan sertifikat saya diterbitkan?",
    a: "Sertifikat diterbitkan setelah Anda menyelesaikan seluruh modul dan tugas pada sebuah kursus serta dinyatakan lulus oleh instruktur.",
  },
  {
    q: "Bagaimana cara mengubah data profil?",
    a: "Buka menu Profil, perbarui nama, nomor telepon, dan alamat, kemudian tekan Simpan Perubahan.",
  },
  {
    q: "Lupa kata sandi, apa yang harus dilakukan?",
    a: "Hubungi tim dukungan LIPO Global Edukasi melalui email atau WhatsApp yang tertera agar akun Anda dapat dipulihkan.",
  },
];

export default function PortalHelpPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">
          Bantuan &amp; FAQ
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Pertanyaan yang sering diajukan seputar penggunaan Portal Siswa.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-2xl border border-slate-200 bg-white p-5"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-navy-900">
              <HelpCircle className="h-4 w-4 shrink-0 text-gold-600" />
              {faq.q}
            </summary>
            <p className="mt-2 pl-6 text-xs leading-relaxed text-slate-600">
              {faq.a}
            </p>
          </details>
        ))}
      </div>

      <div className="rounded-2xl border border-navy-800/15 bg-navy-900 p-6 text-white">
        <h2 className="text-base font-bold">Masih butuh bantuan?</h2>
        <p className="mt-1 text-sm text-slate-300">
          Tim dukungan LIPO Global Edukasi siap membantu Anda.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="mailto:info@lipoglobaledukasi.id"
            className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-xs font-bold text-navy-950 hover:bg-gold-600 hover:text-white"
          >
            <Mail className="h-4 w-4" /> Email Dukungan
          </a>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <Link
            href="/hubungi-kami"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800"
          >
            Halaman Kontak
          </Link>
        </div>
      </div>
    </div>
  );
}
