import { isSupabaseConfigured } from "@/lib/supabase/server";
import { LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_PASSWORD } from "@/lib/auth/local-session";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Masuk",
};

export default function LoginPage() {
  const localMode = !isSupabaseConfigured();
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
