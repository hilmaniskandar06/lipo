import type { SubmissionStatus } from "@/types/database";

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDuration(seconds: number | null): string {
  if (!seconds) return "-";
  const minutes = Math.round(seconds / 60);
  return `${minutes} menit`;
}

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  submitted: "Dikumpulkan",
  reviewed: "Ditinjau",
  returned: "Dikembalikan",
  approved: "Disetujui",
};

export const SUBMISSION_STATUS_STYLES: Record<SubmissionStatus, string> = {
  submitted: "bg-sky-100 text-sky-700",
  reviewed: "bg-amber-100 text-amber-700",
  returned: "bg-rose-100 text-rose-700",
  approved: "bg-emerald-100 text-emerald-700",
};

export const MATERIAL_TYPE_LABELS: Record<string, string> = {
  text: "Teks",
  pdf: "PDF",
  image: "Gambar",
  resource: "Sumber",
  link: "Tautan",
};
