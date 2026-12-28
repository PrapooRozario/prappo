"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  DEFAULT_SETTINGS,
  EMPTY_PORTFOLIO_SNAPSHOT,
  type InquiryMessage,
  type PortfolioSnapshot,
  type SiteSettings,
  type ThemeId,
} from "@/lib/portfolio-types";
import type { Project } from "@/lib/data/projects";
import type { TechCategory } from "@/lib/data/tech-stack";
import type { Certificate } from "@/lib/data/certificates";
import type { Expertise } from "@/lib/data/expertise";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/public";

const THEME_PREF_KEY = "prappo-theme-pref";

export interface MutationResult {
  ok: boolean;
  error?: string;
}

interface PortfolioStoreContextValue {
  data: PortfolioSnapshot;
  hydrated: boolean;
  hasSynced: boolean;
  loading: boolean;
  supabaseConfigured: boolean;
  isAdminAuthed: boolean;
  commandOpen: boolean;
  contactOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  setContactOpen: (open: boolean) => void;
  refreshAll: () => Promise<void>;
  logoutAdmin: () => Promise<void>;
  setTheme: (theme: ThemeId) => Promise<void>;
  updateSettings: (partial: Partial<SiteSettings>) => Promise<MutationResult>;
  addProject: (
    project: Omit<Project, "id" | "order_index" | "number">
  ) => Promise<MutationResult>;
  updateProject: (
    id: string,
    partial: Partial<Project>
  ) => Promise<MutationResult>;
  deleteProject: (id: string) => Promise<MutationResult>;
  toggleFeaturedProject: (id: string) => Promise<MutationResult>;
  addTechCategory: (
    cat: Omit<TechCategory, "id" | "display_id">
  ) => Promise<MutationResult>;
  updateTechCategory: (
    id: string,
    partial: Partial<TechCategory>
  ) => Promise<MutationResult>;
  deleteTechCategory: (id: string) => Promise<MutationResult>;
  addCertificate: (
    cert: Omit<Certificate, "id" | "order_index">
  ) => Promise<MutationResult>;
  deleteCertificate: (id: string) => Promise<MutationResult>;
  addExpertise: (label: string) => Promise<MutationResult>;
  deleteExpertise: (id: string) => Promise<MutationResult>;
  submitMessage: (
    msg: Omit<InquiryMessage, "id" | "createdAt" | "read">
  ) => Promise<MutationResult>;
  toggleMessageRead: (id: string) => Promise<MutationResult>;
  deleteMessage: (id: string) => Promise<MutationResult>;
}

const PortfolioStoreContext = createContext<PortfolioStoreContextValue | null>(
  null
);

function applyThemeAttr(theme: ThemeId) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }
}

function isValidTheme(val: unknown): val is ThemeId {
  return val === "emerald-gold" || val === "cobalt" || val === "rose-noir";
}

function isMissingColumnError(message: string): boolean {
  return (
    message.includes("does not exist") || message.includes("Could not find")
  );
}

function mapSupabaseProject(row: Record<string, unknown>): Project {
  return {
    id: String(row.id),
    slug: String(row.slug ?? ""),
    number: String(row.number ?? "01"),
    title: String(row.title ?? ""),
    category: String(row.category ?? "Full-Stack"),
    year: Number(row.year ?? new Date().getFullYear()),
    image: row.image ? String(row.image) : null,
    url: row.url ? String(row.url) : null,
    repoUrl: row.repo_url ? String(row.repo_url) : undefined,
    description: row.description ? String(row.description) : null,
    order_index: Number(row.order_index ?? 0),
    role: row.role ? String(row.role) : undefined,
    stack: Array.isArray(row.stack) ? (row.stack as string[]) : [],
    outcome: row.outcome ? String(row.outcome) : undefined,
    featured: Boolean(row.featured),
  };
}

function mapSupabaseMessage(row: Record<string, unknown>): InquiryMessage {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    email: String(row.email ?? ""),
    topic: (row.topic as InquiryMessage["topic"]) ?? "Project",
    message: String(row.message ?? ""),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    read: Boolean(row.read),
  };
}

export function PortfolioStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabaseConfigured = isSupabaseConfigured();
  const [data, setData] = useState<PortfolioSnapshot>(EMPTY_PORTFOLIO_SNAPSHOT);
  const [hydrated, setHydrated] = useState(false);
  const [hasSynced, setHasSynced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAdminAuthed, setIsAdminAuthed] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const refreshAll = useCallback(async () => {
    if (!supabaseConfigured) {
      setHasSynced(false);
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const authed = Boolean(user);
      setIsAdminAuthed(authed);

      const [
        projectsRes,
        techCatsRes,
        techItemsRes,
        certsRes,
        expertiseRes,
        settingsRes,
        messagesRes,
      ] = await Promise.all([
        supabase
          .from("projects")
          .select("*")
          .order("order_index", { ascending: true })
          .order("year", { ascending: false }),
        supabase
          .from("tech_categories")
          .select("*")
          .order("display_id", { ascending: true }),
        supabase.from("tech_items").select("*"),
        supabase
          .from("certificates")
          .select("*")
          .order("order_index", { ascending: true })
          .order("year", { ascending: false }),
        supabase
          .from("expertise")
          .select("*")
          .order("order_index", { ascending: true }),
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        authed
          ? supabase
              .from("inquiries")
              .select("*")
              .order("created_at", { ascending: false })
          : Promise.resolve({ data: [], error: null }),
      ]);

      const rawCats = (techCatsRes.data ?? []) as Record<string, unknown>[];
      const rawItems = (techItemsRes.data ?? []) as Record<string, unknown>[];

      const techStack: TechCategory[] = rawCats.map((cat, idx) => ({
        id: String(cat.id),
        display_id: String(cat.display_id ?? String(idx + 1).padStart(2, "0")),
        title: String(cat.title ?? ""),
        summary: cat.summary ? String(cat.summary) : undefined,
        items: rawItems
          .filter((item) => String(item.category_id) === String(cat.id))
          .map((item) => String(item.name ?? ""))
          .filter(Boolean),
      }));

      const rawSettings = (settingsRes.data ?? null) as Record<
        string,
        unknown
      > | null;

      let localTheme: ThemeId | null = null;
      try {
        const stored = window.localStorage.getItem(THEME_PREF_KEY);
        if (isValidTheme(stored)) localTheme = stored;
      } catch {
        // Ignore storage read errors
      }

      const dbTheme =
        rawSettings && isValidTheme(rawSettings.theme)
          ? rawSettings.theme
          : DEFAULT_SETTINGS.theme;
      const effectiveTheme = localTheme ?? dbTheme;

      const settings: SiteSettings = {
        theme: effectiveTheme,
        email: rawSettings?.email
          ? String(rawSettings.email)
          : DEFAULT_SETTINGS.email,
        locationEn: rawSettings?.location_en
          ? String(rawSettings.location_en)
          : DEFAULT_SETTINGS.locationEn,
        locationBn: rawSettings?.location_bn
          ? String(rawSettings.location_bn)
          : DEFAULT_SETTINGS.locationBn,
        availabilityEn: rawSettings?.availability_en
          ? String(rawSettings.availability_en)
          : DEFAULT_SETTINGS.availabilityEn,
        availabilityBn: rawSettings?.availability_bn
          ? String(rawSettings.availability_bn)
          : DEFAULT_SETTINGS.availabilityBn,
        availableForWork:
          typeof rawSettings?.available_for_work === "boolean"
            ? rawSettings.available_for_work
            : DEFAULT_SETTINGS.availableForWork,
        githubUrl: rawSettings?.github_url
          ? String(rawSettings.github_url)
          : DEFAULT_SETTINGS.githubUrl,
        linkedinUrl: rawSettings?.linkedin_url
          ? String(rawSettings.linkedin_url)
          : DEFAULT_SETTINGS.linkedinUrl,
      };

      applyThemeAttr(settings.theme);

      setData({
        projects: ((projectsRes.data ?? []) as Record<string, unknown>[])
          .map(mapSupabaseProject)
          .sort(
            (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
          ),
        techStack,
        certificates: (certsRes.data ?? []) as Certificate[],
        expertise: (expertiseRes.data ?? []) as Expertise[],
        messages: ((messagesRes.data ?? []) as Record<string, unknown>[]).map(
          mapSupabaseMessage
        ),
        settings,
      });
      setHasSynced(true);
    } catch (error) {
      console.error("Failed to sync live portfolio data:", error);
    } finally {
      setLoading(false);
    }
  }, [supabaseConfigured]);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem(THEME_PREF_KEY);
      if (isValidTheme(storedTheme)) {
        applyThemeAttr(storedTheme);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setData((prev) => ({
          ...prev,
          settings: { ...prev.settings, theme: storedTheme },
        }));
      } else {
        applyThemeAttr(DEFAULT_SETTINGS.theme);
      }
    } catch {
      applyThemeAttr(DEFAULT_SETTINGS.theme);
    } finally {
      setHydrated(true);
    }

    if (supabaseConfigured) {
      void refreshAll();
      const supabase = createClient();
      const { data: sub } = supabase.auth.onAuthStateChange(() => {
        void refreshAll();
      });
      return () => {
        sub?.subscription?.unsubscribe();
      };
    }
  }, [refreshAll, supabaseConfigured]);

  // Global keyboard shortcut: Cmd/Ctrl + K opens Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const ensureConfigured = useCallback((): MutationResult | null => {
    if (!supabaseConfigured) {
      return {
        ok: false,
        error:
          "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
      };
    }
    return null;
  }, [supabaseConfigured]);

  const logoutAdmin = useCallback(async () => {
    if (supabaseConfigured) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    setIsAdminAuthed(false);
    setData((prev) => ({ ...prev, messages: [] }));
  }, [supabaseConfigured]);

  const setTheme = useCallback(
    async (theme: ThemeId) => {
      applyThemeAttr(theme);
      setData((prev) => ({ ...prev, settings: { ...prev.settings, theme } }));
      try {
        window.localStorage.setItem(THEME_PREF_KEY, theme);
      } catch {
        // Ignore storage errors
      }
      if (supabaseConfigured && isAdminAuthed) {
        const supabase = createClient();
        await supabase.from("site_settings").upsert({ id: 1, theme });
      }
    },
    [isAdminAuthed, supabaseConfigured]
  );

  const updateSettings = useCallback(
    async (partial: Partial<SiteSettings>): Promise<MutationResult> => {
      const next = { ...data.settings, ...partial };
      setData((prev) => ({ ...prev, settings: next }));
      if (partial.theme) {
        applyThemeAttr(partial.theme);
        try {
          window.localStorage.setItem(THEME_PREF_KEY, partial.theme);
        } catch {
          // Ignore storage errors
        }
      }

      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("site_settings").upsert({
        id: 1,
        theme: next.theme,
        email: next.email,
        location_en: next.locationEn,
        location_bn: next.locationBn,
        availability_en: next.availabilityEn,
        availability_bn: next.availabilityBn,
        available_for_work: next.availableForWork,
        github_url: next.githubUrl,
        linkedin_url: next.linkedinUrl,
      });

      if (error) return { ok: false, error: error.message };
      return { ok: true };
    },
    [data.settings, ensureConfigured]
  );

  const addProject = useCallback(
    async (
      project: Omit<Project, "id" | "order_index" | "number">
    ): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const nextIndex = data.projects.length + 1;
      const slug =
        project.slug ||
        project.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") ||
        `project-${Date.now()}`;

      const corePayload = {
        slug,
        number: String(nextIndex).padStart(2, "0"),
        title: project.title,
        category: project.category,
        year: project.year,
        image: project.image ?? null,
        url: project.url ?? null,
        description: project.description ?? null,
        order_index: nextIndex,
      };

      const fullPayload = {
        ...corePayload,
        repo_url: project.repoUrl ?? null,
        role: project.role ?? null,
        stack: project.stack ?? [],
        outcome: project.outcome ?? null,
        featured: Boolean(project.featured),
      };

      let { error } = await supabase.from("projects").insert(fullPayload);
      if (error && isMissingColumnError(error.message)) {
        const retry = await supabase.from("projects").insert(corePayload);
        error = retry.error;
      } else if (!error && project.featured) {
        await supabase
          .from("projects")
          .update({ featured: false })
          .neq("slug", slug);
      }

      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [data.projects.length, ensureConfigured, refreshAll]
  );

  const updateProject = useCallback(
    async (id: string, partial: Partial<Project>): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();

      const corePayload: Record<string, unknown> = {};
      if (partial.title !== undefined) corePayload.title = partial.title;
      if (partial.slug !== undefined) corePayload.slug = partial.slug;
      if (partial.category !== undefined) corePayload.category = partial.category;
      if (partial.year !== undefined) corePayload.year = partial.year;
      if (partial.image !== undefined) corePayload.image = partial.image;
      if (partial.url !== undefined) corePayload.url = partial.url;
      if (partial.description !== undefined)
        corePayload.description = partial.description;

      const fullPayload: Record<string, unknown> = { ...corePayload };
      if (partial.repoUrl !== undefined)
        fullPayload.repo_url = partial.repoUrl ?? null;
      if (partial.role !== undefined) fullPayload.role = partial.role ?? null;
      if (partial.stack !== undefined) fullPayload.stack = partial.stack ?? [];
      if (partial.outcome !== undefined)
        fullPayload.outcome = partial.outcome ?? null;
      if (partial.featured !== undefined) fullPayload.featured = partial.featured;

      let { error } = await supabase
        .from("projects")
        .update(fullPayload)
        .eq("id", id);

      if (error && isMissingColumnError(error.message)) {
        const retry = await supabase
          .from("projects")
          .update(corePayload)
          .eq("id", id);
        error = retry.error;
      } else if (!error && partial.featured) {
        await supabase
          .from("projects")
          .update({ featured: false })
          .neq("id", id);
      }

      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const deleteProject = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const toggleFeaturedProject = useCallback(
    async (id: string): Promise<MutationResult> => {
      const target = data.projects.find((p) => p.id === id);
      if (!target) return { ok: false, error: "Project not found" };
      return updateProject(id, { featured: !target.featured });
    },
    [data.projects, updateProject]
  );

  const addTechCategory = useCallback(
    async (
      cat: Omit<TechCategory, "id" | "display_id">
    ): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const nextNum = data.techStack.length + 1;
      const { data: inserted, error } = await supabase
        .from("tech_categories")
        .insert({
          display_id: String(nextNum).padStart(2, "0"),
          title: cat.title,
          summary: cat.summary ?? null,
          order_index: nextNum,
        })
        .select("id")
        .single();

      if (error || !inserted) {
        return { ok: false, error: error?.message ?? "Insert failed" };
      }

      if (cat.items.length > 0) {
        const { error: itemsErr } = await supabase.from("tech_items").insert(
          cat.items.map((name, idx) => ({
            category_id: inserted.id,
            name,
            order_index: idx + 1,
          }))
        );
        if (itemsErr) return { ok: false, error: itemsErr.message };
      }

      await refreshAll();
      return { ok: true };
    },
    [data.techStack.length, ensureConfigured, refreshAll]
  );

  const updateTechCategory = useCallback(
    async (
      id: string,
      partial: Partial<TechCategory>
    ): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const catPayload: Record<string, unknown> = {};
      if (partial.title !== undefined) catPayload.title = partial.title;
      if (partial.summary !== undefined)
        catPayload.summary = partial.summary ?? null;
      if (partial.display_id !== undefined)
        catPayload.display_id = partial.display_id;

      if (Object.keys(catPayload).length > 0) {
        const { error } = await supabase
          .from("tech_categories")
          .update(catPayload)
          .eq("id", id);
        if (error) return { ok: false, error: error.message };
      }

      if (partial.items !== undefined) {
        const { error: delErr } = await supabase
          .from("tech_items")
          .delete()
          .eq("category_id", id);
        if (delErr) return { ok: false, error: delErr.message };

        if (partial.items.length > 0) {
          const { error: insErr } = await supabase.from("tech_items").insert(
            partial.items.map((name, idx) => ({
              category_id: id,
              name,
              order_index: idx + 1,
            }))
          );
          if (insErr) return { ok: false, error: insErr.message };
        }
      }

      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const deleteTechCategory = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase
        .from("tech_categories")
        .delete()
        .eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const addCertificate = useCallback(
    async (
      cert: Omit<Certificate, "id" | "order_index">
    ): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("certificates").insert({
        title: cert.title,
        issuer: cert.issuer,
        year: cert.year,
        image: cert.image ?? null,
        credential_url: cert.credential_url ?? null,
        order_index: data.certificates.length + 1,
      });
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [data.certificates.length, ensureConfigured, refreshAll]
  );

  const deleteCertificate = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase
        .from("certificates")
        .delete()
        .eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const addExpertise = useCallback(
    async (label: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("expertise").insert({
        label,
        order_index: data.expertise.length + 1,
      });
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [data.expertise.length, ensureConfigured, refreshAll]
  );

  const deleteExpertise = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("expertise").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  const submitMessage = useCallback(
    async (
      msg: Omit<InquiryMessage, "id" | "createdAt" | "read">
    ): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("inquiries").insert({
        name: msg.name,
        email: msg.email,
        topic: msg.topic,
        message: msg.message,
      });
      if (error) return { ok: false, error: error.message };
      if (isAdminAuthed) {
        await refreshAll();
      }
      return { ok: true };
    },
    [ensureConfigured, isAdminAuthed, refreshAll]
  );

  const toggleMessageRead = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const target = data.messages.find((m) => m.id === id);
      if (!target) return { ok: false, error: "Message not found" };

      const supabase = createClient();
      const { error } = await supabase
        .from("inquiries")
        .update({ read: !target.read })
        .eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [data.messages, ensureConfigured, refreshAll]
  );

  const deleteMessage = useCallback(
    async (id: string): Promise<MutationResult> => {
      const missing = ensureConfigured();
      if (missing) return missing;

      const supabase = createClient();
      const { error } = await supabase.from("inquiries").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
      await refreshAll();
      return { ok: true };
    },
    [ensureConfigured, refreshAll]
  );

  return (
    <PortfolioStoreContext.Provider
      value={{
        data,
        hydrated,
        hasSynced,
        loading,
        supabaseConfigured,
        isAdminAuthed,
        commandOpen,
        contactOpen,
        setCommandOpen,
        setContactOpen,
        refreshAll,
        logoutAdmin,
        setTheme,
        updateSettings,
        addProject,
        updateProject,
        deleteProject,
        toggleFeaturedProject,
        addTechCategory,
        updateTechCategory,
        deleteTechCategory,
        addCertificate,
        deleteCertificate,
        addExpertise,
        deleteExpertise,
        submitMessage,
        toggleMessageRead,
        deleteMessage,
      }}
    >
      {children}
    </PortfolioStoreContext.Provider>
  );
}

export function usePortfolioStore() {
  const ctx = useContext(PortfolioStoreContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioStore must be used within PortfolioStoreProvider"
    );
  }
  return ctx;
}
