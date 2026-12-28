import { createPublicClient } from "../supabase/public";
import { DEFAULT_SETTINGS, type SiteSettings, type ThemeId } from "../portfolio-types";

type SiteSettingsRow = {
  theme?: string | null;
  email?: string | null;
  location_en?: string | null;
  location_bn?: string | null;
  availability_en?: string | null;
  availability_bn?: string | null;
  available_for_work?: boolean | null;
  github_url?: string | null;
  linkedin_url?: string | null;
};

function isValidTheme(val: string | null | undefined): val is ThemeId {
  return val === "emerald-gold" || val === "cobalt" || val === "rose-noir";
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return DEFAULT_SETTINGS;

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      if (error) {
        console.error("Supabase error fetching site settings:", error.message);
      }
      return DEFAULT_SETTINGS;
    }

    const row = data as SiteSettingsRow;
    return {
      theme: isValidTheme(row.theme) ? row.theme : DEFAULT_SETTINGS.theme,
      email: row.email ?? DEFAULT_SETTINGS.email,
      locationEn: row.location_en ?? DEFAULT_SETTINGS.locationEn,
      locationBn: row.location_bn ?? DEFAULT_SETTINGS.locationBn,
      availabilityEn: row.availability_en ?? DEFAULT_SETTINGS.availabilityEn,
      availabilityBn: row.availability_bn ?? DEFAULT_SETTINGS.availabilityBn,
      availableForWork:
        typeof row.available_for_work === "boolean"
          ? row.available_for_work
          : DEFAULT_SETTINGS.availableForWork,
      githubUrl: row.github_url ?? DEFAULT_SETTINGS.githubUrl,
      linkedinUrl: row.linkedin_url ?? DEFAULT_SETTINGS.linkedinUrl,
    };
  } catch (error) {
    console.error("Error fetching site settings:", error);
    return DEFAULT_SETTINGS;
  }
}
