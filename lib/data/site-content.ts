import { fetchSiteContent } from "../api";
import { createPublicClient } from "../supabase/public";

export const SITE_CONTENT_TAG = "site-content";

export type SiteContent = Record<string, string>;

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("site_content")
        .select("key, value");

      if (error) {
        console.error("Supabase error fetching site content:", error.message);
        return {};
      }

      const parsed: SiteContent = {};
      for (const row of data ?? []) {
        if (row?.key) {
          parsed[String(row.key)] = String(row.value ?? "");
        }
      }
      return parsed;
    }

    const data = await fetchSiteContent();
    const items = data?.data || data || [];

    if (Array.isArray(items) && items.length > 0) {
      return items.reduce((acc, item) => {
        if (item && item.key) {
          acc[item.key] = item.value;
        }
        return acc;
      }, {} as SiteContent);
    }

    if (items && typeof items === "object" && Object.keys(items).length > 0) {
      return items as SiteContent;
    }

    return {};
  } catch (error) {
    console.error("Error fetching site content:", error);
    return {};
  }
}
