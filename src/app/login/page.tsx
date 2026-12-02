import { isSupabaseConfigured } from "@/lib/supabase/server";
import { LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_PASSWORD } from "@/lib/auth/local-session";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Masuk",
};

export default function LoginPage() {
  const localMode = !isSupabaseConfigured();

  return (
    <LoginForm
      localMode={localMode}
      localEmail={localMode ? LOCAL_ADMIN_EMAIL : null}
      localPassword={localMode ? LOCAL_ADMIN_PASSWORD : null}
    />
  );
}
