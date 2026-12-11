import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  getResource,
  type AdminField,
  type AdminSelectOption,
  type RelationSource,
} from "@/lib/admin/resources";

export async function listResourceRows(
  key: string,
): Promise<Record<string, unknown>[]> {
  const resource = getResource(key);
  if (!resource || !isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    let query = supabase
      .from(resource.table)
      .select(resource.select ?? "*");

    if (resource.filter) {
      query = query.eq(resource.filter.column, resource.filter.value);
    }

    const { data } = await query.order(resource.orderBy.column, {
      ascending: resource.orderBy.ascending,
    });

    return (data ?? []) as unknown as Record<string, unknown>[];
  } catch {
    return [];
  }
}

async function getRelationOptions(
  source: RelationSource,
): Promise<AdminSelectOption[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();

    switch (source) {
      case "programs": {
        const { data } = await supabase.from("programs").select("id, name").order("name");
        return (data ?? []).map((r) => ({ value: r.id, label: r.name }));
      }
      case "scholarship_programs": {
        const { data } = await supabase
          .from("scholarship_programs")
          .select("id, name")
          .order("name");
        return (data ?? []).map((r) => ({ value: r.id, label: r.name }));
      }
      case "course_categories": {
        const { data } = await supabase
          .from("course_categories")
          .select("id, name")
          .order("name");
        return (data ?? []).map((r) => ({ value: r.id, label: r.name }));
      }
      case "article_categories": {
        const { data } = await supabase
          .from("article_categories")
          .select("id, name")
          .order("name");
        return (data ?? []).map((r) => ({ value: r.id, label: r.name }));
      }
      case "instructors": {
        const { data } = await supabase
          .from("instructors")
          .select("id, users(full_name)");
        return (data ?? []).map((r) => {
          const joined = (r as { users?: { full_name?: string } | null }).users;
          return { value: r.id, label: joined?.full_name ?? "Instruktur" };
        });
      }
      case "users": {
        const { data } = await supabase
          .from("users")
          .select("id, full_name, email")
          .order("full_name");
        return (data ?? []).map((r) => ({
          value: r.id,
          label: r.email ? `${r.full_name} (${r.email})` : r.full_name,
        }));
      }
      case "students": {
        const { data } = await supabase
          .from("users")
          .select("id, full_name, email")
          .eq("role", "student")
          .order("full_name");
        return (data ?? []).map((r) => ({
          value: r.id,
          label: r.email ? `${r.full_name} (${r.email})` : r.full_name,
        }));
      }
      case "courses": {
        const { data } = await supabase
          .from("courses")
          .select("id, title")
          .order("title");
        return (data ?? []).map((r) => ({ value: r.id, label: r.title }));
      }
      case "learning_modules": {
        const { data } = await supabase
          .from("learning_modules")
          .select("id, title, courses(title)")
          .order("display_order");
        return (data ?? []).map((r) => {
          const joined = (r as { courses?: { title?: string } | null }).courses;
          return {
            value: r.id,
            label: joined?.title ? `${joined.title} — ${r.title}` : r.title,
          };
        });
      }
      case "assignments": {
        const { data } = await supabase
          .from("assignments")
          .select("id, title")
          .order("title");
        return (data ?? []).map((r) => ({ value: r.id, label: r.title }));
      }
      default:
        return [];
    }
  } catch {
    return [];
  }
}

export async function buildResourceFormFields(
  key: string,
): Promise<AdminField[]> {
  const resource = getResource(key);
  if (!resource) return [];

  const fields: AdminField[] = [];
  for (const field of resource.fields) {
    if (field.type === "select" && field.optionSource && !field.options) {
      fields.push({ ...field, options: await getRelationOptions(field.optionSource) });
    } else {
      fields.push(field);
    }
  }
  return fields;
}
