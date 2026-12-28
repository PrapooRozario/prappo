import { fetchTechCategories, fetchTechItems } from "../api";
import { createPublicClient } from "../supabase/public";

export const TECH_STACK_TAG = "tech-stack";

export interface TechCategory {
  id: string;
  display_id: string;
  title: string;
  summary?: string;
  items: string[];
}

type TechCategoryRecord = {
  id: string | number;
  display_id?: string;
  title: string;
  summary?: string | null;
  items?: string[];
  order_index?: number;
};

type TechItemRecord = {
  category_id: string | number;
  name?: string;
  title?: string;
  order_index?: number;
};

export async function getTechStack(): Promise<TechCategory[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const [categoriesRes, itemsRes] = await Promise.all([
        supabase
          .from("tech_categories")
          .select("*")
          .order("display_id", { ascending: true }),
        supabase.from("tech_items").select("*"),
      ]);

      if (categoriesRes.error) {
        console.error(
          "Supabase error fetching tech categories:",
          categoriesRes.error.message
        );
        return [];
      }
      if (itemsRes.error) {
        console.error(
          "Supabase error fetching tech items:",
          itemsRes.error.message
        );
      }

      const categories = (categoriesRes.data ?? []) as TechCategoryRecord[];
      const items = (itemsRes.data ?? []) as TechItemRecord[];

      return categories.map((cat, idx) => ({
        id: String(cat.id),
        display_id: cat.display_id || String(idx + 1).padStart(2, "0"),
        title: cat.title,
        summary: cat.summary ?? undefined,
        items: items
          .filter((item) => String(item.category_id) === String(cat.id))
          .map((item) => item.name || item.title || "")
          .filter(Boolean),
      }));
    }

    const [categoriesRes, itemsRes] = await Promise.all([
      fetchTechCategories(),
      fetchTechItems(),
    ]);

    const categories = (categoriesRes?.data || categoriesRes || []) as TechCategoryRecord[];
    const items = (itemsRes?.data || itemsRes || []) as TechItemRecord[];

    if (!Array.isArray(categories) || categories.length === 0) {
      return [];
    }

    return categories.map((cat, idx) => ({
      id: String(cat.id),
      title: cat.title,
      summary: cat.summary ?? undefined,
      display_id: cat.display_id || String(idx + 1).padStart(2, "0"),
      items:
        cat.items ||
        items
          .filter((item) => String(item.category_id) === String(cat.id))
          .map((item) => item.name || item.title || "")
          .filter(Boolean),
    }));
  } catch (error) {
    console.error("Error fetching tech stack:", error);
    return [];
  }
}
