"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import type { AdminColumn, AdminField } from "@/lib/admin/resources";
import { deleteResource, saveResource } from "@/lib/admin/actions";
import {
  AdminPageHeader,
  EmptyState,
  StatusBadge,
  inputClass,
  labelClass,
} from "@/components/admin/ui";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

interface ResourceManagerProps {
  resourceKey: string;
  title: string;
  description: string;
  singular: string;
  columns: AdminColumn[];
  fields: AdminField[];
  rows: Record<string, unknown>[];
  canCreate?: boolean;
  canDelete?: boolean;
}

function formatDate(value: unknown): string {
  if (!value) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(
      new Date(String(value)),
    );
  } catch {
    return "-";
  }
}

function resolveValue(row: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object") {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, row);
}

function renderCell(row: Record<string, unknown>, column: AdminColumn) {
  const value = resolveValue(row, column.key);

  switch (column.kind) {
    case "status":
      return <StatusBadge status={String(value)} />;
    case "boolean":
      return value ? "Ya" : "Tidak";
    case "date":
      return formatDate(value);
    case "order":
      return String(value ?? 0);
    default:
      return value === null || value === undefined || value === ""
        ? "-"
        : String(value);
  }
}

function fieldDefaultValue(field: AdminField, row: Record<string, unknown> | null) {
  const raw = row ? row[field.name] : field.defaultValue;
  if (raw === null || raw === undefined) return "";
  if (field.type === "datetime") return String(raw).slice(0, 16);
  if (field.type === "json") return JSON.stringify(raw, null, 2);
  return String(raw);
}

function FieldControl({
  field,
  row,
  resourceKey,
}: {
  field: AdminField;
  row: Record<string, unknown> | null;
  resourceKey: string;
}) {
  const value = fieldDefaultValue(field, row);

  if (field.type === "image") {
    return (
      <ImageUploadField name={field.name} defaultValue={value} folder={resourceKey} />
    );
  }

  if (field.type === "checkbox") {
    const checked = row ? Boolean(row[field.name]) : Boolean(field.defaultValue);
    return (
      <label className="flex items-center gap-2 py-1 text-sm text-navy-900">
        <input
          type="checkbox"
          name={field.name}
          defaultChecked={checked}
          className="h-4 w-4 rounded border-slate-300"
        />
        {field.label}
      </label>
    );
  }

  if (field.type === "textarea" || field.type === "json") {
    return (
      <textarea
        name={field.name}
        defaultValue={value}
        required={field.required}
        placeholder={field.placeholder}
        rows={field.type === "json" ? 8 : 3}
        className={`${inputClass} ${field.type === "json" ? "font-mono" : ""}`}
      />
    );
  }

  if (field.type === "select") {
    return (
      <select name={field.name} defaultValue={value} required={field.required} className={inputClass}>
        <option value="">— Pilih —</option>
        {(field.options ?? []).map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    );
  }

  const inputType =
    field.type === "number"
      ? "number"
      : field.type === "date"
        ? "date"
        : field.type === "datetime"
          ? "datetime-local"
          : "text";

  return (
    <input
      type={inputType}
      name={field.name}
      defaultValue={value}
      required={field.required}
      placeholder={field.placeholder}
      className={inputClass}
    />
  );
}

export function ResourceManager({
  resourceKey,
  title,
  description,
  singular,
  columns,
  fields,
  rows,
  canCreate = true,
  canDelete = true,
}: ResourceManagerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  function openCreate() {
    setEditing(null);
    setError(null);
    setIsOpen(true);
  }

  function openEdit(row: Record<string, unknown>) {
    setEditing(row);
    setError(null);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    setEditing(null);
    setError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("__id", editing ? String(editing.id) : "");

    startTransition(async () => {
      const result = await saveResource(resourceKey, formData);
      if (result.ok) {
        closeModal();
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  function handleDelete(row: Record<string, unknown>) {
    if (!window.confirm(`Hapus ${singular.toLowerCase()} ini secara permanen?`)) return;
    startTransition(async () => {
      const result = await deleteResource(resourceKey, String(row.id));
      if (!result.ok) setError(result.message);
      else router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={title}
        description={description}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            <Plus className="h-4 w-4" />
            Tambah {singular}
          </button>
        }
      />

      {error && !isOpen ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      {rows.length === 0 ? (
        <EmptyState message={`Belum ada data ${title.toLowerCase()}. Klik "Tambah ${singular}" untuk memulai.`} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-surface-muted text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3 font-semibold">
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={String(row.id)} className="hover:bg-surface-muted/60">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-navy-900">
                      {renderCell(row, column)}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900"
                        aria-label="Ubah"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      {canDelete ? (
                        <button
                          type="button"
                          onClick={() => handleDelete(row)}
                          disabled={isPending}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          aria-label="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy-950/50 p-4 sm:p-8">
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-lg font-bold text-navy-900">
                {editing ? `Ubah ${singular}` : `Tambah ${singular}`}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form key={editing ? String(editing.id) : "new"} onSubmit={handleSubmit}>
              <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto px-6 py-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={field.wide && field.type !== "checkbox" ? "sm:col-span-2" : ""}
                  >
                    {field.type !== "checkbox" ? (
                      <label className={labelClass}>
                        {field.label}
                        {field.required ? <span className="text-red-500"> *</span> : null}
                      </label>
                    ) : null}
                    <FieldControl field={field} row={editing} resourceKey={resourceKey} />
                    {field.help ? (
                      <p className="mt-1 text-[11px] text-slate-400">{field.help}</p>
                    ) : null}
                  </div>
                ))}
              </div>

              {error ? (
                <p className="mx-6 mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
                >
                  {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
