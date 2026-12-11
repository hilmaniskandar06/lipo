import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ClipboardList,
  Download,
  FileText,
  Video,
} from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import {
  getCourseLearning,
  getStudentAssignments,
  type ModuleContent,
} from "@/lib/data/portal-data";
import { ModuleProgressButton } from "@/components/portal/ModuleProgressButton";
import { SubmitAssignmentForm } from "@/components/portal/SubmitAssignmentForm";
import {
  MATERIAL_TYPE_LABELS,
  SUBMISSION_STATUS_LABELS,
  SUBMISSION_STATUS_STYLES,
  formatDate,
} from "@/lib/portal/utils";
import type { Submission } from "@/types/database";

function MaterialList({ data }: { data: ModuleContent }) {
  if (data.materials.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
        <FileText className="h-3.5 w-3.5" /> Materi
      </h3>
      <ul className="space-y-2">
        {data.materials.map((material) => (
          <li
            key={material.id}
            className="rounded-xl border border-slate-200 bg-surface-muted p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-navy-900">
                {material.title}
              </span>
              <span className="rounded-full bg-navy-900/5 px-2 py-0.5 text-[10px] font-bold text-navy-900">
                {MATERIAL_TYPE_LABELS[material.material_type] ?? material.material_type}
              </span>
            </div>
            {material.content_text && (
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                {material.content_text}
              </p>
            )}
            {material.file_url && (
              <a
                href={material.file_url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:underline"
              >
                <Download className="h-3.5 w-3.5" />
                {material.is_downloadable ? "Unduh berkas" : "Buka berkas"}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function VideoList({ data }: { data: ModuleContent }) {
  if (data.videos.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
        <Video className="h-3.5 w-3.5" /> Video Pembelajaran
      </h3>
      <div className="space-y-3">
        {data.videos.map((video) => (
          <div key={video.id}>
            <p className="mb-1.5 text-sm font-semibold text-navy-900">
              {video.title}
            </p>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-black">
              <iframe
                src={video.video_url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AssignmentList({
  data,
  submissions,
}: {
  data: ModuleContent;
  submissions: Map<string, Submission | null>;
}) {
  if (data.assignments.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
        <ClipboardList className="h-3.5 w-3.5" /> Tugas
      </h3>
      <div className="space-y-3">
        {data.assignments.map((assignment) => {
          const submission = submissions.get(assignment.id) ?? null;
          return (
            <div
              key={assignment.id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-navy-900">
                  {assignment.title}
                </p>
                <span className="shrink-0 text-xs font-semibold text-slate-500">
                  {assignment.max_score} poin
                </span>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                {assignment.instructions}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                Tenggat: {formatDate(assignment.due_date)}
              </p>

              {submission ? (
                <div className="mt-3 rounded-lg bg-surface-muted p-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${SUBMISSION_STATUS_STYLES[submission.status]}`}
                  >
                    {SUBMISSION_STATUS_LABELS[submission.status]}
                  </span>
                  {submission.score !== null && (
                    <p className="mt-2 text-xs text-slate-600">
                      Nilai: <strong>{submission.score}</strong> / {assignment.max_score}
                    </p>
                  )}
                  {submission.feedback && (
                    <p className="mt-1 text-xs text-slate-600">
                      Umpan balik: {submission.feedback}
                    </p>
                  )}
                </div>
              ) : (
                <SubmitAssignmentForm assignmentId={assignment.id} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default async function PortalCourseLearningPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requirePortalUser();

  const [learning, assignments] = await Promise.all([
    getCourseLearning(user.id, slug),
    getStudentAssignments(user.id),
  ]);

  if (!learning) notFound();

  const submissions = new Map(
    assignments.map((item) => [item.assignment.id, item.submission] as const),
  );

  const totalModules = learning.modules.length;
  const completedModules = learning.modules.filter(
    (m) => m.progress?.is_completed,
  ).length;
  const percent =
    totalModules === 0 ? 0 : Math.round((completedModules / totalModules) * 100);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <Link
          href="/portal/kursus"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Kursus Saya
        </Link>
        <h1 className="mt-3 text-xl font-bold text-navy-900 sm:text-2xl">
          {learning.course.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {learning.course.short_description ?? learning.course.description}
        </p>
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              {completedModules}/{totalModules} modul selesai
            </span>
            <span className="font-bold text-gold-600">{percent}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gold-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {learning.modules.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Materi untuk kursus ini belum tersedia.
        </div>
      ) : (
        <div className="space-y-5">
          {learning.modules.map((data, index) => (
            <section
              key={data.module.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-sm font-bold text-gold-500">
                    {index + 1}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-navy-900">
                      {data.module.title}
                    </h2>
                    {data.module.description && (
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {data.module.description}
                      </p>
                    )}
                  </div>
                </div>
                <ModuleProgressButton
                  moduleId={data.module.id}
                  completed={Boolean(data.progress?.is_completed)}
                />
              </div>

              <div className="mt-4 space-y-5 border-t border-slate-100 pt-4">
                <MaterialList data={data} />
                <VideoList data={data} />
                <AssignmentList data={data} submissions={submissions} />
                {data.materials.length === 0 &&
                  data.videos.length === 0 &&
                  data.assignments.length === 0 && (
                    <p className="flex items-center gap-1.5 text-xs text-slate-400">
                      <BookOpen className="h-3.5 w-3.5" /> Konten modul belum
                      ditambahkan.
                    </p>
                  )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
