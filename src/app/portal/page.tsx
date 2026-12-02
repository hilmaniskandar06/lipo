import Link from "next/link";
import { BookOpen, GraduationCap } from "lucide-react";

export default function StudentPortalPage() {
  return (
    <div className="min-h-screen bg-surface-muted p-6 sm:p-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-navy-900">
                Portal Siswa LIPO Global Edukasi
              </h1>
              <p className="text-xs text-slate-500">
                Kerangka rute terproteksi RBAC (Fase 1)
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
          >
            Ke Beranda
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-gold-100/60 p-4 text-sm text-navy-900">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
          <p>
            Modul lengkap Portal Siswa (Kursus Saya, Materi Belajar, Video
            Pembelajaran, Tugas, Progres, Sertifikat, dan Bantuan Siswa) akan
            dibangun pada <strong>Fase 4</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
