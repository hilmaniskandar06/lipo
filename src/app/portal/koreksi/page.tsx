import { redirect } from "next/navigation";
import { ClipboardCheck, ExternalLink } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getSubmissionsToReview } from "@/lib/data/instructor-data";
import { GradeSubmissionForm } from "@/components/portal/GradeSubmissionForm";
import {
  SUBMISSION_STATUS_LABELS,
  SUBMISSION_STATUS_STYLES,
  formatDateTime,
} from "@/lib/portal/utils";

export default async function InstructorGradingPage() {
  const user = await requirePortalUser();

  if (
    user.role !== "instructor" &&
    user.role !== "admin" &&
    user.role !== "super_admin"
  ) {
    redirect("/portal");
  }

  const submissions = await getSubmissionsToReview(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">
          Koreksi Tugas
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Tinjau tugas yang dikumpulkan siswa, berikan nilai dan umpan balik.
        </p>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Belum ada tugas yang perlu dikoreksi.
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((item) => {
            const status = item.submission.status;
            return (
              <article
                key={item.submission.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="flex items-center gap-1.5 text-sm font-bold text-navy-900">
                      <ClipboardCheck className="h-4 w-4 text-gold-600" />
                      {item.assignmentTitle}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.studentName} &middot; {item.courseTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Dikumpulkan {formatDateTime(item.submission.submitted_at)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      SUBMISSION_STATUS_STYLES[status] ??
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {SUBMISSION_STATUS_LABELS[status] ?? status}
                  </span>
                </div>

                {item.submission.notes && (
                  <p className="mt-3 rounded-xl bg-surface-muted px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                    {item.submission.notes}
                  </p>
                )}

                {item.submission.file_url && (
                  <a
                    href={item.submission.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Buka berkas tugas
                  </a>
                )}

                <GradeSubmissionForm
                  submissionId={item.submission.id}
                  maxScore={item.maxScore}
                  defaultStatus={status}
                  defaultScore={item.submission.score}
                  defaultFeedback={item.submission.feedback}
                />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
