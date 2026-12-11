import { Bell } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getStudentNotifications } from "@/lib/data/portal-data";
import { MarkAllReadButton } from "@/components/portal/MarkAllReadButton";
import { formatDateTime } from "@/lib/portal/utils";

export default async function PortalNotificationsPage() {
  const user = await requirePortalUser();
  const notifications = await getStudentNotifications(user.id);
  const hasUnread = notifications.some((note) => !note.is_read);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">
            Notifikasi
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Informasi terbaru seputar kursus dan tugas Anda.
          </p>
        </div>
        {hasUnread && <MarkAllReadButton />}
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Belum ada notifikasi.
        </div>
      ) : (
        <ul className="space-y-3">
          {notifications.map((note) => (
            <li
              key={note.id}
              className={`flex items-start gap-3 rounded-2xl border p-5 ${
                note.is_read
                  ? "border-slate-200 bg-white"
                  : "border-gold-500/40 bg-gold-100/40"
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                <Bell className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-navy-900">{note.title}</p>
                  {!note.is_read && (
                    <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-navy-950">
                      Baru
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {note.message}
                </p>
                <p className="mt-1.5 text-[11px] text-slate-400">
                  {formatDateTime(note.created_at)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
