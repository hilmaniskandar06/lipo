import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  ClipboardCheck,
  Globe2,
  GraduationCap,
  Layers,
  Mail,
  Newspaper,
  School,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getAdminDashboardStats, getRecentAuditLogs } from "@/lib/data/admin-data";

interface StatCard {
  label: string;
  value: number;
  icon: LucideIcon;
  href: string;
  accent?: string;
}

export default async function AdminDashboardPage() {
  const [stats, logs] = await Promise.all([
    getAdminDashboardStats(),
    getRecentAuditLogs(),
  ]);

  const cards: StatCard[] = [
    { label: "Total Siswa", value: stats.students, icon: Users, href: "/admin/pengguna" },
    { label: "Siswa Aktif", value: stats.activeStudents, icon: Users, href: "/admin/pengguna" },
    { label: "Program", value: stats.programs, icon: BookOpen, href: "/admin/program" },
    { label: "Kursus", value: stats.courses, icon: GraduationCap, href: "/admin/kursus" },
    { label: "Instruktur", value: stats.instructors, icon: UserRound, href: "/admin/instruktur" },
    { label: "Enrollment", value: stats.enrollments, icon: Layers, href: "/admin/enrollment" },
    { label: "Tugas Perlu Dikoreksi", value: stats.pendingSubmissions, icon: ClipboardCheck, href: "/admin/koreksi" },
    { label: "Sertifikat", value: stats.certificates, icon: Award, href: "/admin/sertifikat" },
    { label: "Program Beasiswa", value: stats.scholarships, icon: Award, href: "/admin/beasiswa" },
    { label: "Penerima Beasiswa", value: stats.awardees, icon: Users, href: "/admin/awardee" },
    { label: "Sekolah Mitra", value: stats.partnerSchools, icon: School, href: "/admin/mitra/sekolah" },
    { label: "Media Partner", value: stats.mediaPartners, icon: Newspaper, href: "/admin/mitra/media" },
    { label: "Mitra Korporasi", value: stats.corporatePartners, icon: Building2, href: "/admin/mitra/korporasi" },
    { label: "Universitas Mitra", value: stats.universityPartners, icon: Globe2, href: "/admin/mitra/universitas" },
    { label: "Pesan Belum Ditangani", value: stats.unresolvedMessages, icon: Mail, href: "/admin/pesan" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">
          Dashboard Admin
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Ringkasan statistik ekosistem LIPO Global Edukasi.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-gold-500/60 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                <card.icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-2xl font-extrabold text-navy-900">
              {card.value}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {card.label}
            </p>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-navy-900">
          Aktivitas Administratif Terbaru
        </h2>
        {logs.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Belum ada aktivitas administratif yang tercatat.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {logs.map((log) => (
              <li key={log.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    {log.action}
                  </p>
                  <p className="text-xs text-slate-500">{log.entity_type}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {new Intl.DateTimeFormat("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(log.created_at))}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
