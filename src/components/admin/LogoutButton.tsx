"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { localAdminLogout } from "@/lib/auth/login-actions";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      await localAdminLogout();
    } catch {
      // Abaikan; sesi lokal mungkin tidak aktif.
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch {
        // Abaikan; tetap arahkan pengguna ke halaman login.
      }
    }

    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 disabled:opacity-60"
    >
      <LogOut className="h-3.5 w-3.5" />
      {loading ? "Keluar..." : "Keluar"}
    </button>
  );
}
