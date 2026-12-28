import { fetchNavLinks } from "../api";
import { createPublicClient } from "../supabase/public";

export const NAV_LINKS_TAG = "nav-links";

export type NavLink = {
  id: string;
  label: string;
  href: string;
  order_index: number;
};

const CORE_NAV_LINKS: NavLink[] = [
  { id: "nav-work", label: "Work", href: "/work", order_index: 1 },
  { id: "nav-about", label: "About", href: "/about", order_index: 2 },
  { id: "nav-contact", label: "Contact", href: "/#contact", order_index: 3 },
];

export async function getNavLinks(): Promise<NavLink[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("nav_links")
        .select("*")
        .order("order_index", { ascending: true });

      if (error) {
        console.error("Supabase error fetching nav links:", error.message);
        return CORE_NAV_LINKS;
      }
      const list = (data as NavLink[]) ?? [];
      return list.length > 0 ? list : CORE_NAV_LINKS;
    }

    const data = await fetchNavLinks();
    const list = data?.data || data;
    return Array.isArray(list) && list.length > 0 ? list : CORE_NAV_LINKS;
  } catch (error) {
    console.error("Error fetching nav links:", error);
    return CORE_NAV_LINKS;
  }
}
