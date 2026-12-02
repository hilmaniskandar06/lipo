"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadMedia } from "@/lib/admin/upload-actions";
import { inputClass } from "@/components/admin/ui";

interface ImageUploadFieldProps {
  name: string;
  defaultValue: string;
  folder: string;
}

export function ImageUploadField({ name, defaultValue, folder }: ImageUploadFieldProps) {
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setBusy(true);
    setError(null);

    const formData = new FormData();
    formData.set("file", file);
    formData.set("folder", folder);

    const result = await uploadMedia(formData);
    setBusy(false);

    if (result.ok && result.url) {
      setValue(result.url);
    } else {
      setError(result.message);
    }

    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="/uploads/... atau tempel URL gambar"
          className={inputClass}
        />
        {value ? (
          <button
            type="button"
            onClick={() => setValue("")}
            className="shrink-0 rounded-lg border border-slate-200 px-3 text-slate-500 hover:bg-slate-50"
            aria-label="Kosongkan gambar"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 disabled:opacity-60"
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ImagePlus className="h-4 w-4 text-gold-600" />
          )}
          Unggah Gambar
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFile}
          className="hidden"
        />
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Pratinjau"
            className="h-10 w-10 rounded-lg border border-slate-200 object-cover"
          />
        ) : null}
      </div>

      {error ? <p className="text-[11px] text-red-600">{error}</p> : null}
    </div>
  );
}
