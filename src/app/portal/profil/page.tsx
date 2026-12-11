import { BadgeCheck } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getPortalProfile } from "@/lib/data/portal-data";
import { ProfileForm } from "@/components/portal/ProfileForm";
import { ROLE_LABELS } from "@/lib/auth/rbac";

export default async function PortalProfilePage() {
  const user = await requirePortalUser();
  const profile = await getPortalProfile(user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">Profil Saya</h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola data pribadi dan informasi akun Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
          <ProfileForm profile={profile} />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
            <BadgeCheck className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-navy-900">
            Informasi Akun
          </h2>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Peran</dt>
              <dd className="font-semibold text-navy-900">
                {ROLE_LABELS[profile.role]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Nomor Siswa</dt>
              <dd className="font-semibold text-navy-900">
                {profile.student_code ?? "Belum tersedia"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Asal Sekolah</dt>
              <dd className="font-semibold text-navy-900">
                {profile.school_origin ?? "-"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Institusi</dt>
              <dd className="font-semibold text-navy-900">
                {profile.institution_name ?? "-"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
