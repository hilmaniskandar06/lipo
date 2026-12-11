"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { updateStudentProfile } from "@/lib/portal/actions";
import type { PortalProfile } from "@/lib/data/portal-data";

export function ProfileForm({ profile }: { profile: PortalProfile }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(profile.full_name);
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [address, setAddress] = useState(profile.address ?? "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData();
    formData.set("full_name", fullName);
    formData.set("phone", phone);
    formData.set("address", address);

    const result = await updateStudentProfile(formData);
    setLoading(false);
    setMessage(result.message ?? (result.ok ? "Tersimpan." : "Gagal menyimpan."));

    if (result.ok) router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-xs font-semibold text-navy-900">
          Nama Lengkap
        </label>
        <input
          type="text"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-navy-900">
          Email
        </label>
        <input
          type="email"
          value={profile.email}
          disabled
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-navy-900">
          Nomor Telepon
        </label>
        <input
          type="text"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+62 ..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-navy-900">
          Alamat
        </label>
        <textarea
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-gold-500 transition hover:bg-navy-800 disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          {loading ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
        {message && <span className="text-xs text-slate-500">{message}</span>}
      </div>
    </form>
  );
}
