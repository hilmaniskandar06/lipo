"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Save } from "lucide-react";
import { saveSetting } from "@/lib/admin/settings-actions";
import type { SystemSettingRow } from "@/lib/data/admin-data";
import { AdminPageHeader, inputClass, labelClass } from "@/components/admin/ui";

function SettingForm({ setting }: { setting: SystemSettingRow }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [valueText, setValueText] = useState(
    JSON.stringify(setting.value, null, 2),
  );
  const [description, setDescription] = useState(setting.description ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setError(null);
    setSaved(false);
    startTransition(async () => {
      const result = await saveSetting(setting.key, valueText, description);
      if (result.ok) {
        setSaved(true);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-navy-900">{setting.key}</p>
          <p className="text-[11px] text-slate-400">
            Nilai dalam format JSON
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : saved ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Save className="h-3.5 w-3.5" />
          )}
          {isPending ? "Menyimpan..." : saved ? "Tersimpan" : "Simpan"}
        </button>
      </div>

      <label className={labelClass}>Keterangan</label>
      <input
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className={`${inputClass} mb-3`}
      />

      <label className={labelClass}>Nilai (JSON)</label>
      <textarea
        value={valueText}
        onChange={(event) => setValueText(event.target.value)}
        rows={8}
        className={`${inputClass} font-mono`}
      />

      {error ? (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SettingsEditor({ settings }: { settings: SystemSettingRow[] }) {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pengaturan Sistem"
        description="Kelola identitas institusi dan variabel konfigurasi sistem."
      />

      {settings.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Belum ada pengaturan sistem tersimpan.
        </p>
      ) : (
        <div className="space-y-4">
          {settings.map((setting) => (
            <SettingForm key={setting.key} setting={setting} />
          ))}
        </div>
      )}
    </div>
  );
}
