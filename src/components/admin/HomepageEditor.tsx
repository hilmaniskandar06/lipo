"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { saveHomepageContent } from "@/lib/admin/settings-actions";
import type { HomepageContent } from "@/types/database";
import { AdminPageHeader, inputClass, labelClass } from "@/components/admin/ui";

type Homepage = Required<HomepageContent>;

export function HomepageEditor({ initial }: { initial: Homepage }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [hero, setHero] = useState(initial.hero);
  const [about, setAbout] = useState(initial.about);
  const [advantages, setAdvantages] = useState(initial.advantages);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setError(null);
    setSaved(false);
    startTransition(async () => {
      const result = await saveHomepageContent({ hero, about, advantages });
      if (result.ok) {
        setSaved(true);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  const pointsText = (hero.points ?? []).join("\n");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Konten Beranda"
        description="Kelola teks bagian Hero, Tentang, dan Keunggulan di halaman beranda."
        action={
          <button
            type="button"
            onClick={handleSave}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            {isPending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : saved ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            {isPending ? "Menyimpan..." : saved ? "Tersimpan" : "Simpan Perubahan"}
          </button>
        }
      />

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      {/* Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-bold text-navy-900">Bagian Hero</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Label / Badge</label>
            <input
              value={hero.badge ?? ""}
              onChange={(e) => setHero({ ...hero, badge: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Judul Utama</label>
            <input
              value={hero.title ?? ""}
              onChange={(e) => setHero({ ...hero, title: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className={labelClass}>Judul Sorotan (warna emas)</label>
          <input
            value={hero.highlight ?? ""}
            onChange={(e) => setHero({ ...hero, highlight: e.target.value })}
            className={inputClass}
          />
        </div>
        <div className="mt-4">
          <label className={labelClass}>Deskripsi</label>
          <textarea
            value={hero.description ?? ""}
            onChange={(e) => setHero({ ...hero, description: e.target.value })}
            rows={3}
            className={inputClass}
          />
        </div>
        <div className="mt-4">
          <label className={labelClass}>Poin Keunggulan (satu per baris)</label>
          <textarea
            value={pointsText}
            onChange={(e) =>
              setHero({
                ...hero,
                points: e.target.value
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean),
              })
            }
            rows={4}
            className={inputClass}
          />
        </div>
      </section>

      {/* Tentang */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-bold text-navy-900">Bagian Tentang</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Label Kecil (eyebrow)</label>
            <input
              value={about.eyebrow ?? ""}
              onChange={(e) => setAbout({ ...about, eyebrow: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Judul</label>
            <input
              value={about.title ?? ""}
              onChange={(e) => setAbout({ ...about, title: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className={labelClass}>Deskripsi</label>
          <textarea
            value={about.body ?? ""}
            onChange={(e) => setAbout({ ...about, body: e.target.value })}
            rows={3}
            className={inputClass}
          />
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className={labelClass}>Kartu Pilar</span>
            <button
              type="button"
              onClick={() =>
                setAbout({
                  ...about,
                  cards: [...(about.cards ?? []), { label: "", desc: "" }],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Kartu
            </button>
          </div>
          <div className="space-y-3">
            {(about.cards ?? []).map((card, index) => (
              <div key={index} className="flex flex-col gap-2 sm:flex-row">
                <input
                  value={card.label}
                  placeholder="Label (mis. Visi)"
                  onChange={(e) => {
                    const cards = [...(about.cards ?? [])];
                    cards[index] = { ...cards[index], label: e.target.value };
                    setAbout({ ...about, cards });
                  }}
                  className={`${inputClass} sm:max-w-40`}
                />
                <input
                  value={card.desc}
                  placeholder="Deskripsi"
                  onChange={(e) => {
                    const cards = [...(about.cards ?? [])];
                    cards[index] = { ...cards[index], desc: e.target.value };
                    setAbout({ ...about, cards });
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() =>
                    setAbout({
                      ...about,
                      cards: (about.cards ?? []).filter((_, i) => i !== index),
                    })
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 text-slate-500 hover:border-red-300 hover:text-red-600"
                  aria-label="Hapus kartu"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-bold text-navy-900">Bagian Keunggulan</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Label Kecil (eyebrow)</label>
            <input
              value={advantages.eyebrow ?? ""}
              onChange={(e) =>
                setAdvantages({ ...advantages, eyebrow: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Judul</label>
            <input
              value={advantages.title ?? ""}
              onChange={(e) =>
                setAdvantages({ ...advantages, title: e.target.value })
              }
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className={labelClass}>Poin Keunggulan</span>
            <button
              type="button"
              onClick={() =>
                setAdvantages({
                  ...advantages,
                  items: [...(advantages.items ?? []), { title: "", desc: "" }],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Poin
            </button>
          </div>
          <div className="space-y-3">
            {(advantages.items ?? []).map((item, index) => (
              <div key={index} className="flex flex-col gap-2 sm:flex-row">
                <input
                  value={item.title}
                  placeholder="Judul poin"
                  onChange={(e) => {
                    const items = [...(advantages.items ?? [])];
                    items[index] = { ...items[index], title: e.target.value };
                    setAdvantages({ ...advantages, items });
                  }}
                  className={`${inputClass} sm:max-w-64`}
                />
                <input
                  value={item.desc}
                  placeholder="Deskripsi"
                  onChange={(e) => {
                    const items = [...(advantages.items ?? [])];
                    items[index] = { ...items[index], desc: e.target.value };
                    setAdvantages({ ...advantages, items });
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() =>
                    setAdvantages({
                      ...advantages,
                      items: (advantages.items ?? []).filter((_, i) => i !== index),
                    })
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 text-slate-500 hover:border-red-300 hover:text-red-600"
                  aria-label="Hapus poin"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
