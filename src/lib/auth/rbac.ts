export type AppRole =
  | "super_admin"
  | "admin"
  | "instructor"
  | "student"
  | "visitor";

export const ROLE_LABELS: Record<AppRole, string> = {
  super_admin: "Super Admin",
  admin: "Administrator",
  instructor: "Instruktur",
  student: "Siswa",
  visitor: "Pengunjung",
};

export function canAccessAdmin(role: AppRole | null | undefined): boolean {
  return role === "super_admin" || role === "admin" || role === "instructor";
}

export function canManageSystem(role: AppRole | null | undefined): boolean {
  return role === "super_admin";
}

export function canAccessPortal(role: AppRole | null | undefined): boolean {
  return (
    role === "student" ||
    role === "super_admin" ||
    role === "admin" ||
    role === "instructor"
  );
}
