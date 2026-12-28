import { fetchSocialLinks } from "../api";
import { createPublicClient } from "../supabase/public";

export const SOCIAL_LINKS_TAG = "social-links";

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  order_index: number;
};

export async function getSocialLinks(): Promise<SocialLink[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("social_links")
        .select("*")
        .order("order_index", { ascending: true });

      if (error) {
        console.error("Supabase error fetching social links:", error.message);
        return [];
      }
      return (data as SocialLink[]) ?? [];
    }

    const data = await fetchSocialLinks();
    const list = data?.data || data;
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error("Error fetching social links:", error);
    return [];
  }
}
