import { CheckCircle2, Layers } from "lucide-react";
import type { WebsitePageSection } from "@/types/database";

export function ContentSections({ sections }: { sections: WebsitePageSection[] }) {
  if (sections.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-2xl border border-slate-200 bg-surface-muted p-8"
        >
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-navy-900">{section.title}</h2>
          {section.body && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {section.body}
            </p>
          )}
          {section.items && section.items.length > 0 && (
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
