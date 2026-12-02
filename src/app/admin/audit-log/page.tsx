import { getAuditLogs } from "@/lib/data/admin-data";
import { AdminPageHeader, EmptyState, inputClass } from "@/components/admin/ui";

export const metadata = {
  title: "Audit Log",
};

const ACTION_LABELS: Record<string, string> = {
  create: "Tambah",
  update: "Ubah",
  delete: "Hapus",
};

function formatDateTime(value: string) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default async function AuditLogPage({
  searchParams,
}: {
  searchParams: Promise<{ action?: string }>;
}) {
  const { action } = await searchParams;
  const logs = await getAuditLogs({ action });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Audit Log"
        description="Riwayat aktivitas administratif pada ekosistem."
        action={
          <form method="get" className="flex items-center gap-2">
            <input
              type="text"
              name="action"
              defaultValue={action ?? ""}
              placeholder="Filter aksi (create/update/delete)"
              className={`${inputClass} sm:w-64`}
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Cari
            </button>
          </form>
        }
      />

      {logs.length === 0 ? (
        <EmptyState message="Belum ada aktivitas administratif yang tercatat." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-surface-muted text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Waktu</th>
                <th className="px-4 py-3 font-semibold">Aktor</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
                <th className="px-4 py-3 font-semibold">Entitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-surface-muted/60">
                  <td className="px-4 py-3 text-slate-500">
                    {formatDateTime(log.created_at)}
                  </td>
                  <td className="px-4 py-3 text-navy-900">
                    <span className="font-semibold">
                      {log.actor_name ?? "Sistem"}
                    </span>
                    {log.actor_email ? (
                      <span className="block text-xs text-slate-400">
                        {log.actor_email}
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-navy-900/5 px-2 py-0.5 text-[11px] font-semibold text-navy-900">
                      {ACTION_LABELS[log.action] ?? log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-navy-900">
                    {log.entity_type}
                    {log.entity_id ? (
                      <span className="block truncate text-xs text-slate-400">
                        {log.entity_id}
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
