import { notFound } from "next/navigation";
import { getResource } from "@/lib/admin/resources";
import {
  buildResourceFormFields,
  listResourceRows,
} from "@/lib/data/admin-resources";
import { ResourceManager } from "@/components/admin/ResourceManager";

export async function ResourcePage({ resourceKey }: { resourceKey: string }) {
  const resource = getResource(resourceKey);
  if (!resource) notFound();

  const [rows, fields] = await Promise.all([
    listResourceRows(resourceKey),
    buildResourceFormFields(resourceKey),
  ]);

  return (
    <ResourceManager
      resourceKey={resource.key}
      title={resource.title}
      description={resource.description}
      singular={resource.singular}
      columns={resource.columns}
      fields={fields}
      rows={rows}
      canCreate={resource.canCreate !== false}
      canDelete={resource.canDelete !== false}
    />
  );
}
