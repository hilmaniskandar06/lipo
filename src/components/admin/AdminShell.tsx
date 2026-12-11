"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Award,
  Bell,
  BookCheck,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  Globe2,
  GraduationCap,
  History,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  Link as LinkIcon,
  Mail,
  Menu,
  Newspaper,
  Settings,
  ShieldCheck,
  School,
  Tag,
  UserCog,
  UserRound,
  Users,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { ROLE_LABELS } from "@/lib/auth/rbac";
import type { AdminProfile } from "@/lib/auth/admin";
import { LogoutButton } from "@/components/admin/LogoutButton";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: "Ringkasan",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "Konten Website",
    items: [
      { label: "Beranda", href: "/admin/beranda", icon: LayoutTemplate },
      { label: "Program", href: "/admin/program", icon: BookOpen },
      { label: "Kursus", href: "/admin/kursus", icon: GraduationCap },
      { label: "Kategori Kursus", href: "/admin/kategori-kursus", icon: Layers },
      { label: "Artikel", href: "/admin/artikel", icon: Newspaper },
      { label: "Kategori Artikel", href: "/admin/kategori-artikel", icon: Tag },
      { label: "Instruktur", href: "/admin/instruktur", icon: UserCog },
      { label: "Banner Beranda", href: "/admin/banner", icon: FileText },
      { label: "Halaman Website", href: "/admin/halaman", icon: FileText },
    ],
  },
  {
    title: "Pembelajaran (LMS)",
    items: [
      { label: "Modul", href: "/admin/modul", icon: BookOpen },
      { label: "Materi", href: "/admin/materi", icon: FileText },
      { label: "Video", href: "/admin/video", icon: Video },
      { label: "Tugas", href: "/admin/tugas", icon: ClipboardList },
      { label: "Koreksi Tugas", href: "/admin/koreksi", icon: CheckCircle2 },
    ],
  },
  {
    title: "Akademik",
    items: [
      { label: "Siswa", href: "/admin/siswa", icon: UserRound },
      { label: "Enrollment", href: "/admin/enrollment", icon: BookCheck },
      { label: "Sertifikat", href: "/admin/sertifikat", icon: Award },
      { label: "Notifikasi", href: "/admin/notifikasi", icon: Bell },
    ],
  },
  {
    title: "Beasiswa",
    items: [
      { label: "Program Beasiswa", href: "/admin/beasiswa", icon: Award },
      { label: "Penerima Beasiswa", href: "/admin/awardee", icon: Users },
    ],
  },
  {
    title: "Mitra",
    items: [
      { label: "Sekolah Mitra", href: "/admin/mitra/sekolah", icon: School },
      { label: "Media Partner", href: "/admin/mitra/media", icon: Newspaper },
      { label: "Mitra Korporasi", href: "/admin/mitra/korporasi", icon: Building2 },
      { label: "Universitas Mitra", href: "/admin/mitra/universitas", icon: Globe2 },
    ],
  },
  {
    title: "Sistem",
    items: [
      { label: "Pesan Kontak", href: "/admin/pesan", icon: Mail },
      { label: "Menu Navigasi", href: "/admin/navigasi", icon: Menu },
      { label: "Tautan Eksternal", href: "/admin/tautan", icon: LinkIcon },
      { label: "Pengguna", href: "/admin/pengguna", icon: ShieldCheck },
      { label: "Audit Log", href: "/admin/audit-log", icon: History },
      { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings },
    ],
  },
];

export function AdminShell({
  profile,
  children,
}: {
  profile: AdminProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebar = (
    <nav className="flex h-full flex-col gap-6 overflow-y-auto px-3 py-5">
      <Link
        href="/admin"
        onClick={() => setSidebarOpen(false)}
        className="flex items-center gap-2.5 px-2"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div className="leading-tight">
          <span className="block text-sm font-extrabold text-white">
            LIPO Admin
          </span>
          <span className="block text-[11px] text-slate-400">
            Panel Manajemen
          </span>
        </div>
      </Link>

      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition ${
                      active
                        ? "bg-navy-800 font-semibold text-gold-500"
                        : "text-slate-300 hover:bg-navy-800/60 hover:text-white"
                    }`}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-surface-muted">
      {/* Sidebar - Desktop */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-navy-800 bg-navy-900 lg:block">
        {sidebar}
      </aside>

      {/* Sidebar - Mobile Drawer */}
      {sidebarOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-40 bg-navy-950/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-navy-900">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Buka menu admin"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 hover:text-navy-900"
            >
              &larr; Lihat Website
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-navy-900">
                {profile.full_name}
              </p>
              <p className="text-[11px] text-slate-500">
                {ROLE_LABELS[profile.role]}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-gold-500">
              {profile.full_name.charAt(0).toUpperCase()}
            </div>
            <LogoutButton />
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
