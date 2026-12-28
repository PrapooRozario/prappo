import { fetchProjects } from "../api";
import { createPublicClient } from "../supabase/public";

export const PROJECTS_TAG = "projects";
export const projectTag = (slug: string) => `project:${slug}`;

export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  year: number;
  image: string | null;
  url: string | null;
  description: string | null;
  order_index: number;
  role?: string;
  stack?: string[];
  outcome?: string;
  repoUrl?: string;
  featured?: boolean;
};

type SupabaseProjectRow = {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  year: number;
  image: string | null;
  url: string | null;
  repo_url?: string | null;
  description: string | null;
  order_index: number;
  role?: string | null;
  stack?: string[] | null;
  outcome?: string | null;
  featured?: boolean | null;
};

function mapProjectRow(row: SupabaseProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    number: row.number,
    title: row.title,
    category: row.category,
    year: row.year,
    image: row.image ?? null,
    url: row.url ?? null,
    repoUrl: row.repo_url ?? undefined,
    description: row.description ?? null,
    order_index: row.order_index ?? 0,
    role: row.role ?? undefined,
    stack: Array.isArray(row.stack) ? row.stack : [],
    outcome: row.outcome ?? undefined,
    featured: Boolean(row.featured),
  };
}

export async function getProjects(): Promise<Project[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("order_index", { ascending: true })
        .order("year", { ascending: false });

      if (error) {
        console.error("Supabase error fetching projects:", error.message);
        return [];
      }
      return (data as SupabaseProjectRow[])
        .map(mapProjectRow)
        .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    const data = await fetchProjects();
    const list = data?.data || data;
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}
