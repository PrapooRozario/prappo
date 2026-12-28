import { fetchCertificates } from "../api";
import { createPublicClient } from "../supabase/public";

export const CERTIFICATES_TAG = "certificates";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: number;
  image: string | null;
  credential_url: string | null;
  order_index: number;
};

export async function getCertificates(): Promise<Certificate[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("order_index", { ascending: true })
        .order("year", { ascending: false });

      if (error) {
        console.error("Supabase error fetching certificates:", error.message);
        return [];
      }
      return (data as Certificate[]) ?? [];
    }

    const data = await fetchCertificates();
    const list = data?.data || data;
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error("Error fetching certificates:", error);
    return [];
  }
}
