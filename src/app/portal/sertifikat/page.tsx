import { Award, Download } from "lucide-react";
import { requirePortalUser } from "@/lib/auth/portal";
import { getStudentCertificates } from "@/lib/data/portal-data";
import { formatDate } from "@/lib/portal/utils";

export default async function PortalCertificatesPage() {
  const user = await requirePortalUser();
  const certificates = await getStudentCertificates(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-navy-900 sm:text-2xl">Sertifikat</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sertifikat kelulusan kursus yang telah Anda selesaikan.
        </p>
      </div>

      {certificates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Belum ada sertifikat. Selesaikan kursus Anda untuk memperolehnya.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                <Award className="h-6 w-6" />
              </div>
              <h2 className="mt-3 text-sm font-bold text-navy-900">
                {certificate.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Nomor: {certificate.certificate_number}
              </p>
              <p className="text-xs text-slate-400">
                Diterbitkan: {formatDate(certificate.issued_at)}
              </p>
              <a
                href={certificate.file_url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2 text-xs font-bold text-navy-950 transition hover:bg-gold-600 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" /> Unduh Sertifikat
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
