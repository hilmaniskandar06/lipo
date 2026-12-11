"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { toggleModuleProgress } from "@/lib/portal/actions";

export function ModuleProgressButton({
  moduleId,
  completed,
}: {
  moduleId: string;
  completed: boolean;
}) {
  const router = useRouter();
  const [done, setDone] = useState(completed);
  const [pending, startTransition] = useTransition();

  function handleClick() {
    const next = !done;
    setDone(next);

    const formData = new FormData();
    formData.set("moduleId", moduleId);
    formData.set("completed", String(next));

    startTransition(async () => {
      await toggleModuleProgress(formData);
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:opacity-60 ${
        done
          ? "bg-emerald-100 text-emerald-700"
          : "border border-slate-200 text-navy-900 hover:bg-slate-50"
      }`}
    >
      {done ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : (
        <Circle className="h-3.5 w-3.5" />
      )}
      {done ? "Selesai" : "Tandai Selesai"}
    </button>
  );
}
