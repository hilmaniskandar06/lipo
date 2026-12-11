import { ClipboardList } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getStudentAssignments } from "@/lib/data/portal-data";
import { SubmitAssignmentForm } from "@/components/portal/SubmitAssignmentForm";
import {
  SUBMISSION_STATUS_LABELS,
  SUBMISSION_STATUS_STYLES,
  formatDate,
} from "@/lib/portal/utils";

export default async function PortalAssignmentsPage() {
  const user = await requirePortalUser();
  const assignments = await getStudentAssignments(user.id);

  const pending = assignments.filter((item) => !item.submission);
  const completed = assignments.filter((item) => item.submission);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">Tugas</h1>
        <p className="mt-1 text-sm text-slate-500">
          Kumpulkan tugas dari kursus yang Anda ikuti dan pantau penilaiannya.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Perlu Dikumpulkan ({pending.length})
        </h2>
        {pending.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Tidak ada tugas yang menunggu.
          </div>
        ) : (
          pending.map((item) => (
            <div
              key={item.assignment.id}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                    <ClipboardList className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">
                      {item.assignment.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {item.courseTitle} &middot; {item.moduleTitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-slate-500">
                  {item.assignment.max_score} poin
                </span>
              </div>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                {item.assignment.instructions}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                Tenggat: {formatDate(item.assignment.due_date)}
              </p>
              <SubmitAssignmentForm assignmentId={item.assignment.id} />
            </div>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Sudah Dikumpulkan ({completed.length})
        </h2>
        {completed.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Belum ada tugas yang dikumpulkan.
          </div>
        ) : (
          completed.map((item) => {
            const submission = item.submission!;
            return (
              <div
                key={item.assignment.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">
                      {item.assignment.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {item.courseTitle} &middot; {item.moduleTitle}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${SUBMISSION_STATUS_STYLES[submission.status]}`}
                  >
                    {SUBMISSION_STATUS_LABELS[submission.status]}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500">
                  <span>Dikumpulkan: {formatDate(submission.submitted_at)}</span>
                  {submission.score !== null && (
                    <span>
                      Nilai:{" "}
                      <strong className="text-navy-900">
                        {submission.score}
                      </strong>{" "}
                      / {item.assignment.max_score}
                    </span>
                  )}
                </div>
                {submission.feedback && (
                  <p className="mt-2 rounded-lg bg-surface-muted p-3 text-xs text-slate-600">
                    Umpan balik: {submission.feedback}
                  </p>
                )}
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
