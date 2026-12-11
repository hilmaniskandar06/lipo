import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Camera,
  ThumbsUp,
  Video,
  Briefcase,
  MessageCircle,
  Globe,
  Link2,
  type LucideIcon,
} from "lucide-react";
import { CurrentYear } from "@/components/layout/CurrentYear";
import type {
  ExternalLink,
  NavigationMenu,
  SiteIdentity,
  SocialLink,
} from "@/types/database";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  instagram: Camera,
  facebook: ThumbsUp,
  youtube: Video,
  linkedin: Briefcase,
  twitter: MessageCircle,
  x: MessageCircle,
  website: Globe,
};

interface FooterProps {
  identity: SiteIdentity;
  items: NavigationMenu[];
  externalLinks: Record<string, ExternalLink>;
  socialLinks: SocialLink[];
}

export function Footer({
  identity,
  items,
  externalLinks,
  socialLinks,
}: FooterProps) {
  const android = externalLinks.download_android;
  const ios = externalLinks.download_ios;

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identitas */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-500">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  {identity.brand_name}
                </h3>
                <p className="text-xs text-gold-500">{identity.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {identity.meaning}. Ekosistem pendidikan digital terintegrasi untuk
              pelatihan bahasa, keterampilan, beasiswa, dan studi internasional.
            </p>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {socialLinks.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform.toLowerCase()] ?? Link2;
                  return (
                    <a
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-navy-900 text-slate-300 transition hover:border-gold-500 hover:text-gold-500"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tautan Cepat */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5 text-sm">
              {items.map((item) => (
                <li key={item.id}>
                  {item.is_external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-500"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="hover:text-gold-500">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan & Aplikasi */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Layanan &amp; Aplikasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              {android && (
                <li>
                  <a
                    href={android.url}
                    target={android.open_in_new_tab ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="hover:text-gold-500"
                  >
                    {android.label}
                  </a>
                </li>
              )}
              {ios && (
                <li>
                  <a
                    href={ios.url}
                    target={ios.open_in_new_tab ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="hover:text-gold-500"
                  >
                    {ios.label}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Hubungi Kami
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>{identity.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{identity.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{identity.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; <CurrentYear /> {identity.brand_name}. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex gap-6">
            <Link href="/kebijakan-privasi" className="hover:text-slate-300">
              Kebijakan Privasi
            </Link>
            <Link href="/syarat-ketentuan" className="hover:text-slate-300">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
