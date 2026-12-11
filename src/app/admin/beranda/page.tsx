import { HomepageEditor } from "@/components/admin/HomepageEditor";
import { getSystemSettings } from "@/lib/data/admin-data";
import {
  DEFAULT_HOMEPAGE_CONTENT,
  mergeHomepageContent,
} from "@/lib/data/public-data";

export default async function AdminHomepagePage() {
  const settings = await getSystemSettings();
  const row = settings.find((setting) => setting.key === "homepage_content");
  const initial = row ? mergeHomepageContent(row.value) : DEFAULT_HOMEPAGE_CONTENT;

  return <HomepageEditor initial={initial} />;
}
