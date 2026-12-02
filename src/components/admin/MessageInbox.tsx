"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Mail, Trash2, Undo2 } from "lucide-react";
import { deleteMessage, setMessageResolved } from "@/lib/admin/inbox-actions";
import type { ContactMessageRow } from "@/lib/data/admin-data";
import { AdminPageHeader, EmptyState } from "@/components/admin/ui";

function formatDateTime(value: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function MessageInbox({ messages }: { messages: ContactMessageRow[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggleResolved(message: ContactMessageRow) {
    startTransition(async () => {
      const result = await setMessageResolved(message.id, !message.is_resolved);
      if (!result.ok) setError(result.message);
      else router.refresh();
    });
  }

  function handleDelete(message: ContactMessageRow) {
    if (!window.confirm("Hapus pesan ini secara permanen?")) return;
    startTransition(async () => {
      const result = await deleteMessage(message.id);
      if (!result.ok) setError(result.message);
      else router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pesan Kontak"
        description="Pesan yang dikirim melalui formulir Hubungi Kami."
      />

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {messages.length === 0 ? (
        <EmptyState message="Belum ada pesan kontak yang masuk." />
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`rounded-2xl border bg-white p-5 ${
                message.is_resolved ? "border-slate-200" : "border-gold-500/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
                    <Mail className="h-4 w-4 text-slate-400" />
                    {message.subject}
                    {!message.is_resolved ? (
                      <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-bold text-gold-600">
                        BARU
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {message.sender_name} &middot; {message.sender_email}
                    {message.sender_phone ? ` · ${message.sender_phone}` : ""}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {formatDateTime(message.created_at)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleResolved(message)}
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                  >
                    {message.is_resolved ? (
                      <>
                        <Undo2 className="h-3.5 w-3.5" /> Buka Lagi
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Tandai Selesai
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(message)}
                    disabled={isPending}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    aria-label="Hapus pesan"
                  >
                    {isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm text-slate-600">
                {message.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
