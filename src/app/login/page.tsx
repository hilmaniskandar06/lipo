import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_PASSWORD } from "@/lib/auth/local-session";
import { LoginForm } from "@/components/auth/LoginForm";

// Halaman ini membaca cookie sesi untuk mengalihkan pengguna yang sudah login.
// Karena Cache Components aktif, segmen ini diizinkan memblokir di server.
export const instant = false;

export const metadata = {
  title: "Masuk",
};

const ADMIN_ROLES = ["super_admin", "admin", "instructor"];

export default async function LoginPage() {
  const localMode = !isSupabaseConfigured();

  // Jika sudah login, langsung arahkan sesuai peran. Ini mencegah form login
  // tampil kembali (termasuk tombol yang menampilkan status "Memverifikasi").
  if (!localMode) {
    const cookieStore = await cookies();
    const hasSession = cookieStore
      .getAll()
      .some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));

    if (hasSession) {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from("users")
          .select("role")
          .eq("id", user.id)
          .single();

        const role = profile?.role ?? "student";
        redirect(ADMIN_ROLES.includes(role) ? "/admin" : "/portal");
      }
    }
  }

  const showDemoAccounts =
    process.env.NEXT_PUBLIC_SHOW_DEMO_LOGINS !== "false";

  return (
    <LoginForm
      localMode={localMode}
      localEmail={localMode ? LOCAL_ADMIN_EMAIL : null}
      localPassword={localMode ? LOCAL_ADMIN_PASSWORD : null}
      showDemoAccounts={showDemoAccounts}
    />
  );
}
