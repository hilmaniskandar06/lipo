"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Smartphone, ExternalLink, LogIn, GraduationCap } from "lucide-react";
import type { ExternalLink as ExternalLinkType, NavigationMenu, SiteIdentity } from "@/types/database";

interface NavbarProps {
  identity: SiteIdentity;
  items: NavigationMenu[];
  externalLinks: Record<string, ExternalLinkType>;
}

export function Navbar({ identity, items, externalLinks }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appMenuOpen, setAppMenuOpen] = useState(false);

  const registerCta = externalLinks.register_cta;
  const android = externalLinks.download_android;
  const ios = externalLinks.download_ios;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-500 shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-navy-900">
              {identity.brand_name}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              {identity.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-700">
          {items.map((item) =>
            item.is_external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-navy-900 whitespace-nowrap"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-navy-900 whitespace-nowrap"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Action Buttons */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          {android || ios ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAppMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
              >
                <Smartphone className="h-4 w-4 text-gold-600" />
                Unduh Aplikasi
              </button>
              {appMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  {android && (
                    <a
                      href={android.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <span>{android.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  )}
                  {ios && (
                    <a
                      href={ios.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <span>{ios.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ) : null}

          {registerCta && (
            <a
              href={registerCta.url}
              target={registerCta.open_in_new_tab ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-bold text-navy-950 shadow-sm transition hover:bg-gold-600 hover:text-white"
            >
              {registerCta.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-navy-800"
          >
            <LogIn className="h-3.5 w-3.5" />
            Masuk Siswa
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Buka menu navigasi"
          onClick={() => setMobileOpen((v) => !v)}
          className="xl:hidden rounded-lg p-2 text-navy-900 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <div className="grid grid-cols-1 gap-1">
            {items.map((item) =>
              item.is_external ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
          <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
            {registerCta && (
              <a
                href={registerCta.url}
                target={registerCta.open_in_new_tab ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950"
              >
                {registerCta.label}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <LogIn className="h-4 w-4" />
              Masuk Siswa
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
