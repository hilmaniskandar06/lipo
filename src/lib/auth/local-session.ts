import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { AppRole } from "@/lib/auth/rbac";

const COOKIE_NAME = "lipo_local_session";
const SECRET = process.env.LOCAL_ADMIN_SECRET ?? "lipo-local-dev-secret";

export const LOCAL_ADMIN_EMAIL = process.env.LOCAL_ADMIN_EMAIL ?? "admin@lipo.test";
export const LOCAL_ADMIN_PASSWORD = process.env.LOCAL_ADMIN_PASSWORD ?? "admin123";

export interface LocalSession {
  id: string;
  email: string;
  full_name: string;
  role: AppRole;
}

function sign(payload: string): string {
  return createHmac("sha256", SECRET).update(payload).digest("base64url");
}

function encode(session: LocalSession): string {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(token: string | undefined): LocalSession | null {
  if (!token) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  try {
    if (!timingSafeEqual(Buffer.from(signature), Buffer.from(sign(payload)))) {
      return null;
    }
  } catch {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString()) as LocalSession;
  } catch {
    return null;
  }
}

export async function getLocalSession(): Promise<LocalSession | null> {
  const store = await cookies();
  return decode(store.get(COOKIE_NAME)?.value);
}

export async function setLocalSession(session: LocalSession): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, encode(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearLocalSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export function verifyLocalCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL.toLowerCase() &&
    password === LOCAL_ADMIN_PASSWORD
  );
}
