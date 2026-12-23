"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GraduationCap, Lock, Mail, AlertCircle, Info } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { localAdminLogin } from "@/lib/auth/login-actions";

interface LoginFormProps {
  localMode: boolean;
  localEmail: string | null;
  localPassword: string | null;
  showDemoAccounts: boolean;
}

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@lipo.test" },
  { role: "Instruktur", email: "instruktur@lipo.test" },
  { role: "Siswa", email: "siswa@lipo.test" },
];

const DEMO_PASSWORD = "admin123";

export function LoginForm({
  localMode,
  localEmail,
  localPassword,
  showDemoAccounts,
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(localMode && localEmail ? localEmail : "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Saat halaman dipulihkan dari cache browser (tombol Back/Forward), status
  // loading bisa "nyangkut" menampilkan "Memverifikasi...". Reset saat itu.
  useEffect(() => {
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) {
        setLoading(false);
      }
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    if (localMode) {
      const formData = new FormData();
      formData.set("email", email);
      formData.set("password", password);

      const result = await localAdminLogin(formData);
      if (!result.ok) {
        setErrorMsg(result.message ?? "Email atau kata sandi salah.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
      return;
    }

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg("Email atau kata sandi tidak valid.");
        setLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from("users")
        .select("role, is_active")
        .eq("id", data.user.id)
        .single();

      if (profile && !profile.is_active) {
        await supabase.auth.signOut();
        setErrorMsg("Akun Anda sedang dinonaktifkan. Hubungi administrator.");
        setLoading(false);
        return;
      }

      const role = profile?.role ?? "student";
      if (["super_admin", "admin", "instructor"].includes(role)) {
        router.push("/admin");
      } else {
        router.push("/portal");
      }
      router.refresh();
    } catch {
      setErrorMsg(
        "Konfigurasi Supabase (.env.local) belum terpasang atau terjadi gangguan koneksi."
      );
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
              <GraduationCap className="h-6 w-6" />
            </div>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-navy-900">
            Masuk Ekosistem LIPO
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Portal Siswa, Instruktur, dan Administrator
          </p>
        </div>

        {localMode && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Mode lokal aktif (Supabase belum terpasang)</p>
              <p className="mt-1">
                Masuk sebagai Super Admin dengan email{" "}
                <strong>{localEmail}</strong> dan kata sandi{" "}
                <strong>{localPassword}</strong>.
              </p>
            </div>
          </div>
        )}

        {showDemoAccounts && (
          <div className="mb-4 rounded-xl border border-slate-200 bg-surface-muted p-3 text-xs text-slate-600">
            <p className="mb-1.5 font-semibold text-navy-900">Akun Demo</p>
            <ul className="space-y-1">
              {DEMO_ACCOUNTS.map((account) => (
                <li
                  key={account.email}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="font-medium text-slate-500">
                    {account.role}
                  </span>
                  <span className="font-mono text-navy-900">{account.email}</span>
                </li>
              ))}
            </ul>
            <p className="mt-1.5">
              Kata sandi:{" "}
              <span className="font-mono font-semibold text-navy-900">
                {DEMO_PASSWORD}
              </span>
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-navy-900"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-navy-900"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-navy-900 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            {loading ? "Memverifikasi..." : "Masuk"}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="font-medium text-navy-900 hover:underline">
            &larr; Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
