import { fetchExpertise } from "../api";
import { createPublicClient } from "../supabase/public";

export const EXPERTISE_TAG = "expertise";

export type Expertise = {
  id: string;
  label: string;
  order_index: number;
};

export async function getExpertise(): Promise<Expertise[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("expertise")
        .select("*")
        .order("order_index", { ascending: true });

      if (error) {
        console.error("Supabase error fetching expertise:", error.message);
        return [];
      }
      return (data as Expertise[]) ?? [];
    }

    const data = await fetchExpertise();
    const list = data?.data || data;
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error("Error fetching expertise:", error);
    return [];
  }
}
