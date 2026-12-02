import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/public/ContactForm";

export const metadata = {
  title: "Hubungi Kami",
};

export default function HubungiKamiPage() {
  return (
    <div className="bg-surface-muted min-h-screen">
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            Layanan Informasi
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Hubungi LIPO Global Edukasi
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Ada pertanyaan seputar program pelatihan, beasiswa, atau kemitraan?
            Kirimkan pesan Anda melalui formulir di bawah ini.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-900">Kontak Resmi</h2>
              <ul className="mt-4 space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span>Jakarta Selatan, DKI Jakarta, Indonesia</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-gold-600" />
                  <span>info@lipoglobaledukasi.id</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-gold-600" />
                  <span>+62 21 5550 1234</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
            <h2 className="mb-5 text-lg font-bold text-navy-900">
              Kirim Pesan
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
