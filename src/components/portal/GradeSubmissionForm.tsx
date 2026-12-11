"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { gradeSubmission } from "@/lib/portal/actions";
import { SUBMISSION_STATUS_LABELS } from "@/lib/portal/utils";

export function GradeSubmissionForm({
  submissionId,
  maxScore,
  defaultStatus,
  defaultScore,
  defaultFeedback,
}: {
  submissionId: string;
  maxScore: number;
  defaultStatus: string;
  defaultScore: number | null;
  defaultFeedback: string | null;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(
    defaultStatus === "submitted" ? "reviewed" : defaultStatus,
  );
  const [score, setScore] = useState(defaultScore === null ? "" : String(defaultScore));
  const [feedback, setFeedback] = useState(defaultFeedback ?? "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData();
    formData.set("submissionId", submissionId);
    formData.set("status", status);
    formData.set("score", score);
    formData.set("feedback", feedback);

    const result = await gradeSubmission(formData);
    setLoading(false);

    if (result.ok) {
      setMessage(result.message ?? "Penilaian disimpan.");
      router.refresh();
    } else {
      setMessage(result.message ?? "Gagal menyimpan penilaian.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 space-y-3 border-t border-slate-100 pt-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Status
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
          >
            {(["reviewed", "returned", "approved"] as const).map((value) => (
              <option key={value} value={value}>
                {SUBMISSION_STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Nilai (maks {maxScore})
          </label>
          <input
            type="number"
            value={score}
            onChange={(event) => setScore(event.target.value)}
            min={0}
            max={maxScore}
            placeholder="0"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">
          Umpan Balik
        </label>
        <textarea
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          rows={2}
          placeholder="Tuliskan catatan untuk siswa..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-gold-500 transition hover:bg-navy-800 disabled:opacity-60"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {loading ? "Menyimpan..." : "Simpan Penilaian"}
        </button>
        {message && <span className="text-xs text-slate-500">{message}</span>}
      </div>
    </form>
  );
}
