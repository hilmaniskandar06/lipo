"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCheck } from "lucide-react";
import { markAllNotificationsRead } from "@/lib/portal/actions";

export function MarkAllReadButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);

  function handleClick() {
    startTransition(async () => {
      const result = await markAllNotificationsRead();
      if (result.ok) {
        setDone(true);
        router.refresh();
      }
    });
  }

  if (done) return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 disabled:opacity-60"
    >
      <CheckCheck className="h-3.5 w-3.5" />
      {pending ? "Memproses..." : "Tandai semua dibaca"}
    </button>
  );
}
