"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { submitAssignment } from "@/lib/portal/actions";

export function SubmitAssignmentForm({
  assignmentId,
}: {
  assignmentId: string;
}) {
  const router = useRouter();
  const [fileUrl, setFileUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData();
    formData.set("assignmentId", assignmentId);
    formData.set("fileUrl", fileUrl);
    formData.set("notes", notes);

    const result = await submitAssignment(formData);
    setLoading(false);

    if (result.ok) {
      setMessage(result.message ?? "Tugas dikumpulkan.");
      router.refresh();
    } else {
      setMessage(result.message ?? "Gagal mengumpulkan tugas.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
      <input
        type="url"
        value={fileUrl}
        onChange={(event) => setFileUrl(event.target.value)}
        placeholder="Tempel tautan berkas tugas (Google Drive, dll.)"
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
      />
      <textarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Catatan untuk instruktur (opsional)"
        rows={2}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-gold-500"
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-gold-500 transition hover:bg-navy-800 disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          {loading ? "Mengirim..." : "Kumpulkan Tugas"}
        </button>
        {message && <span className="text-xs text-slate-500">{message}</span>}
      </div>
    </form>
  );
}
