"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Award,
  Bell,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Menu,
  UserCog,
  X,
  type LucideIcon,
} from "lucide-react";
import { ROLE_LABELS } from "@/lib/auth/rbac";
import type { AppRole } from "@/lib/auth/rbac";
import { LogoutButton } from "@/components/admin/LogoutButton";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const STUDENT_NAV: NavItem[] = [
  { label: "Ringkasan", href: "/portal", icon: LayoutDashboard },
  { label: "Kursus Saya", href: "/portal/kursus", icon: BookOpen },
  { label: "Tugas", href: "/portal/tugas", icon: ClipboardList },
  { label: "Sertifikat", href: "/portal/sertifikat", icon: Award },
  { label: "Notifikasi", href: "/portal/notifikasi", icon: Bell },
  { label: "Profil", href: "/portal/profil", icon: UserCog },
  { label: "Bantuan", href: "/portal/bantuan", icon: HelpCircle },
];

const INSTRUCTOR_NAV: NavItem[] = [
  { label: "Ringkasan", href: "/portal", icon: LayoutDashboard },
  { label: "Kelas Saya", href: "/portal/kelas", icon: BookOpen },
  { label: "Koreksi Tugas", href: "/portal/koreksi", icon: ClipboardCheck },
  { label: "Profil", href: "/portal/profil", icon: UserCog },
  { label: "Bantuan", href: "/portal/bantuan", icon: HelpCircle },
];

export function PortalShell({
  user,
  children,
}: {
  user: { full_name: string; role: AppRole };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isInstructor = user.role === "instructor";
  const navItems = isInstructor ? INSTRUCTOR_NAV : STUDENT_NAV;
  const portalLabel = isInstructor ? "Portal Instruktur" : "Portal Siswa";

  function isActive(href: string) {
    if (href === "/portal") return pathname === "/portal";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebar = (
    <nav className="flex h-full flex-col gap-2 px-3 py-5">
      <Link
        href="/portal"
        onClick={() => setSidebarOpen(false)}
        className="mb-4 flex items-center gap-2.5 px-2"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div className="leading-tight">
          <span className="block text-sm font-extrabold text-white">
            LIPO Portal
          </span>
          <span className="block text-[11px] text-slate-400">
            {portalLabel}
          </span>
        </div>
      </Link>

      <ul className="space-y-0.5">
        {navItems.map((item) => {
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
    </nav>
  );

  return (
    <div className="min-h-screen bg-surface-muted">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-navy-800 bg-navy-900 lg:block">
        {sidebar}
      </aside>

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
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Buka menu portal"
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
              <p className="text-xs font-bold text-navy-900">{user.full_name}</p>
              <p className="text-[11px] text-slate-500">
                {ROLE_LABELS[user.role]}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-gold-500">
              {user.full_name.charAt(0).toUpperCase()}
            </div>
            <LogoutButton />
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
