"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  Award,
  Inbox,
  Palette,
  ExternalLink,
  Plus,
  Trash2,
  Star,
  Pencil,
  Check,
  Mail,
  RotateCcw,
  LogOut,
  X,
} from "lucide-react";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { THEME_OPTIONS } from "@/lib/portfolio-types";
import type { Project } from "@/lib/data/projects";

type AdminTab =
  | "overview"
  | "projects"
  | "skills"
  | "credentials"
  | "inbox"
  | "settings";

const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: "projects", label: "Projects", icon: <FolderKanban className="w-4 h-4" /> },
  { id: "skills", label: "Skills & Stack", icon: <Layers className="w-4 h-4" /> },
  { id: "credentials", label: "Credentials", icon: <Award className="w-4 h-4" /> },
  { id: "inbox", label: "Inbox", icon: <Inbox className="w-4 h-4" /> },
  { id: "settings", label: "Theme & Profile", icon: <Palette className="w-4 h-4" /> },
];

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "Full-Stack",
  year: 2026,
  role: "Full-Stack Developer",
  image: "",
  description: "",
  outcome: "",
  stackText: "",
  url: "",
  repoUrl: "",
  featured: false,
};

export function AdminDashboardClient() {
  const router = useRouter();
  const {
    data,
    supabaseConfigured,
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
    toggleMessageRead,
    deleteMessage,
  } = usePortfolioStore();
  const { lang, setLang } = useLanguage();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [notice, setNotice] = useState<string | null>(null);

  // Project editor modal state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  // Skills form state
  const [newCatTitle, setNewCatTitle] = useState("");
  const [newCatSummary, setNewCatSummary] = useState("");
  const [newCatItems, setNewCatItems] = useState("");
  const [skillDrafts, setSkillDrafts] = useState<Record<string, string>>({});

  // Credentials & Expertise form state
  const [certTitle, setCertTitle] = useState("");
  const [certIssuer, setCertIssuer] = useState("");
  const [certYear, setCertYear] = useState("2026");
  const [expLabel, setExpLabel] = useState("");

  // Settings drafts
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [profileDraft, setProfileDraft] = useState<{
    email?: string;
    locationEn?: string;
    githubUrl?: string;
    linkedinUrl?: string;
  }>({});

  const unreadCount = data.messages.filter((m) => !m.read).length;

  const showToast = (text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice(null), 2400);
  };

  const openNewProject = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowProjectForm(true);
  };

  const openEditProject = (project: Project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      slug: project.slug,
      category: project.category,
      year: project.year,
      role: project.role ?? "Full-Stack Developer",
      image: project.image ?? "",
      description: project.description ?? "",
      outcome: project.outcome ?? "",
      stackText: (project.stack ?? []).join(", "),
      url: project.url ?? "",
      repoUrl: project.repoUrl ?? "",
      featured: Boolean(project.featured),
    });
    setShowProjectForm(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const stack = form.stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      category: form.category.trim() || "Full-Stack",
      year: Number(form.year) || 2026,
      role: form.role.trim(),
      image: form.image.trim() || null,
      description: form.description.trim(),
      outcome: form.outcome.trim(),
      stack,
      url: form.url.trim() || null,
      repoUrl: form.repoUrl.trim() || undefined,
      featured: form.featured,
    };

    const res = editingId
      ? await updateProject(editingId, payload)
      : await addProject({ ...payload, slug: form.slug.trim() });

    if (!res.ok) {
      showToast(res.error || "Failed to save project");
      return;
    }

    showToast(editingId ? "Project updated" : "Project added to portfolio");
    setShowProjectForm(false);
    setEditingId(null);
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatTitle.trim()) return;
    const items = newCatItems
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const res = await addTechCategory({
      title: newCatTitle.trim(),
      summary: newCatSummary.trim() || undefined,
      items,
    });
    if (!res.ok) {
      showToast(res.error || "Failed to add category");
      return;
    }
    setNewCatTitle("");
    setNewCatSummary("");
    setNewCatItems("");
    showToast("Category added");
  };

  const handleAddSkillItem = async (catId: string, existingItems: string[]) => {
    const val = (skillDrafts[catId] ?? "").trim();
    if (!val) return;
    const res = await updateTechCategory(catId, {
      items: [...existingItems, val],
    });
    if (!res.ok) {
      showToast(res.error || "Failed to add skill");
      return;
    }
    setSkillDrafts((prev) => ({ ...prev, [catId]: "" }));
  };

  const handleRemoveSkillItem = async (
    catId: string,
    existingItems: string[],
    itemToRemove: string
  ) => {
    const res = await updateTechCategory(catId, {
      items: existingItems.filter((item) => item !== itemToRemove),
    });
    if (!res.ok) showToast(res.error || "Failed to remove skill");
  };

  const handleAddCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certTitle.trim() || !certIssuer.trim()) return;
    const res = await addCertificate({
      title: certTitle.trim(),
      issuer: certIssuer.trim(),
      year: Number(certYear) || 2026,
      image: null,
      credential_url: null,
    });
    if (!res.ok) {
      showToast(res.error || "Failed to add credential");
      return;
    }
    setCertTitle("");
    setCertIssuer("");
    showToast("Credential added");
  };

  const handleAddExpertise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expLabel.trim()) return;
    const res = await addExpertise(expLabel.trim());
    if (!res.ok) {
      showToast(res.error || "Failed to add expertise");
      return;
    }
    setExpLabel("");
    showToast("Expertise item added");
  };

  const handleSignOut = async () => {
    await logoutAdmin();
    router.push("/admin");
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      {/* Left Sidebar */}
      <aside
        className="w-full lg:w-[260px] shrink-0 border-b lg:border-b-0 lg:border-r flex flex-col justify-between p-5 lg:p-6"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line-subtle)",
        }}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="font-sans text-[19px] tracking-[-0.03em] hover:opacity-80"
            >
              Prappo <span style={{ color: "var(--theme-accent)" }}>Studio</span>
            </Link>
            <Link
              href="/"
              title="Open live portfolio"
              className="p-2 border hover:opacity-80 transition-opacity"
              style={{
                borderColor: "var(--theme-line-subtle)",
                color: "var(--theme-muted)",
              }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[14px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--theme-accent)",
                          color: "var(--theme-accent-ink)",
                          fontWeight: 500,
                        }
                      : { color: "var(--theme-muted)" }
                  }
                >
                  <span className="inline-flex items-center gap-2.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                  {tab.id === "inbox" && unreadCount > 0 && (
                    <span
                      className="font-mono text-[11px] tabular-nums"
                      style={
                        active
                          ? { color: "var(--theme-accent-ink)" }
                          : { color: "var(--theme-accent)" }
                      }
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div
          className="hidden lg:flex flex-col gap-2 pt-6 border-t"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <Link
            href="/"
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 border text-[13px] hover:opacity-85 transition-opacity"
            style={{ borderColor: "var(--theme-line-subtle)" }}
          >
            <span>View live site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full inline-flex items-center gap-2.5 px-3.5 py-2.5 text-[13px] cursor-pointer hover:opacity-100 opacity-75"
            style={{ color: "var(--theme-muted)" }}
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit dashboard
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10 max-w-[1180px]">
        {/* Top Bar inside Main */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <div>
            <h1 className="font-sans text-[28px] md:text-[34px] tracking-[-0.03em] leading-tight">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h1>
            <p
              className="text-[13px] mt-1"
              style={{ color: "var(--theme-muted)" }}
            >
              Changes sync directly to your live Supabase database.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {notice && (
              <span
                className="font-mono text-[12px] px-3 py-1.5 border"
                style={{
                  borderColor: "var(--theme-line)",
                  color: "var(--theme-accent)",
                  backgroundColor: "var(--theme-surface)",
                }}
              >
                {notice}
              </span>
            )}
            <button
              type="button"
              onClick={openNewProject}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium theme-accent-bg cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              New project
            </button>
          </div>
        </div>

        {!supabaseConfigured && (
          <div
            role="alert"
            className="mb-8 p-4 border text-[13px] leading-[1.6]"
            style={{
              borderColor: "var(--theme-line)",
              backgroundColor: "var(--theme-surface)",
              color: "var(--theme-accent)",
            }}
          >
            Supabase is not configured in this environment. Set{" "}
            <code className="font-mono text-[12px]">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="font-mono text-[12px]">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            to load and manage live records.
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Projects",
                  value: String(data.projects.length).padStart(2, "0"),
                },
                {
                  label: "Skill Groups",
                  value: String(data.techStack.length).padStart(2, "0"),
                },
                {
                  label: "Unread Inbox",
                  value: String(unreadCount).padStart(2, "0"),
                },
                {
                  label: "Credentials",
                  value: String(data.certificates.length).padStart(2, "0"),
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 border"
                  style={{
                    backgroundColor: "var(--theme-surface)",
                    borderColor: "var(--theme-line-subtle)",
                  }}
                >
                  <p
                    className="text-[12px] font-mono"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="font-mono text-[32px] tabular-nums mt-2 leading-none"
                    style={{ color: "var(--theme-accent)" }}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Theme Switcher Card */}
            <div
              className="p-6 border space-y-4"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-[16px] font-medium">Active site palette</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("settings")}
                  className="text-[12px] font-mono cursor-pointer hover:opacity-80"
                  style={{ color: "var(--theme-accent)" }}
                >
                  All settings →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {THEME_OPTIONS.map((th) => {
                  const active = data.settings.theme === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => {
                        setTheme(th.id);
                        showToast(`Theme switched to ${th.name}`);
                      }}
                      className="flex items-center justify-between p-4 border text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: th.surface,
                        borderColor: active
                          ? th.accent
                          : "var(--theme-line-subtle)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="w-5 h-5 rounded-full border border-white/25"
                          style={{ backgroundColor: th.accent }}
                        />
                        <span className="text-[14px] text-white">
                          {th.name}
                        </span>
                      </span>
                      {active && (
                        <Check className="w-4 h-4" style={{ color: th.accent }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Inbox */}
            <div
              className="p-6 border space-y-4"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-medium">Recent inquiries</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("inbox")}
                  className="text-[12px] font-mono cursor-pointer"
                  style={{ color: "var(--theme-accent)" }}
                >
                  Open inbox →
                </button>
              </div>
              {data.messages.length === 0 ? (
                <p
                  className="text-[14px]"
                  style={{ color: "var(--theme-muted)" }}
                >
                  No messages yet.
                </p>
              ) : (
                <div
                  className="divide-y"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                >
                  {data.messages.slice(0, 3).map((msg) => (
                    <div
                      key={msg.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium flex items-center gap-2">
                          <span>{msg.name}</span>
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: "var(--theme-muted)" }}
                          >
                            · {msg.topic}
                          </span>
                          {!msg.read && (
                            <span
                              className="font-mono text-[11px]"
                              style={{ color: "var(--theme-accent)" }}
                            >
                              New
                            </span>
                          )}
                        </p>
                        <p
                          className="text-[13px] truncate max-w-xl mt-0.5"
                          style={{ color: "var(--theme-muted)" }}
                        >
                          {msg.message}
                        </p>
                      </div>
                      <span
                        className="font-mono text-[11px] shrink-0"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {msg.email}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            {data.projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 p-4 md:p-5 border"
                style={{
                  backgroundColor: "var(--theme-surface)",
                  borderColor: "var(--theme-line-subtle)",
                }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="relative w-24 h-16 shrink-0 overflow-hidden border"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  >
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div
                      className="font-mono text-[11px] tabular-nums"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      <span style={{ color: "var(--theme-accent)" }}>
                        {project.number}
                      </span>{" "}
                      · {project.category} · {project.year}
                      {project.featured && (
                        <span
                          className="ml-2"
                          style={{ color: "var(--theme-accent)" }}
                        >
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-[18px] tracking-[-0.02em] truncate">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      toggleFeaturedProject(project.id);
                      showToast("Featured slot updated");
                    }}
                    title="Set as featured hero project"
                    className="inline-flex items-center gap-1.5 px-3 py-2 border text-[12px] cursor-pointer"
                    style={
                      project.featured
                        ? {
                            borderColor: "var(--theme-accent)",
                            color: "var(--theme-accent)",
                          }
                        : {
                            borderColor: "var(--theme-line-subtle)",
                            color: "var(--theme-muted)",
                          }
                    }
                  >
                    <Star className="w-3.5 h-3.5" />
                    {project.featured ? "Featured" : "Feature"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditProject(project)}
                    aria-label={`Edit ${project.title}`}
                    className="p-2 border cursor-pointer hover:opacity-80"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteProject(project.id);
                      showToast("Project deleted");
                    }}
                    aria-label={`Delete ${project.title}`}
                    className="p-2 border cursor-pointer text-rose-400 hover:bg-rose-500/10"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SKILLS & STACK TAB */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddCategory}
              className="p-6 border grid grid-cols-1 md:grid-cols-3 gap-4"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <input
                type="text"
                required
                value={newCatTitle}
                onChange={(e) => setNewCatTitle(e.target.value)}
                placeholder="Category title (e.g. Cloud & DevOps)"
                className="px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              />
              <input
                type="text"
                value={newCatItems}
                onChange={(e) => setNewCatItems(e.target.value)}
                placeholder="Skills (comma-separated)"
                className="px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-[14px] font-medium theme-accent-bg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add category
              </button>
            </form>

            <div className="space-y-4">
              {data.techStack.map((cat) => (
                <div
                  key={cat.id}
                  className="p-6 border space-y-4"
                  style={{
                    backgroundColor: "var(--theme-surface)",
                    borderColor: "var(--theme-line-subtle)",
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: "var(--theme-accent)" }}
                      >
                        {cat.display_id}
                      </span>
                      <h3 className="text-[20px] tracking-[-0.02em]">
                        {cat.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteTechCategory(cat.id);
                        showToast("Category removed");
                      }}
                      className="p-2 border text-rose-400 cursor-pointer"
                      style={{ borderColor: "var(--theme-line-subtle)" }}
                      aria-label={`Delete ${cat.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 px-3 py-1.5 border font-mono text-[12px]"
                        style={{ borderColor: "var(--theme-line-subtle)" }}
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveSkillItem(cat.id, cat.items, item)
                          }
                          aria-label={`Remove ${item}`}
                          className="opacity-60 hover:opacity-100 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 max-w-sm">
                    <input
                      type="text"
                      value={skillDrafts[cat.id] ?? ""}
                      onChange={(e) =>
                        setSkillDrafts((prev) => ({
                          ...prev,
                          [cat.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddSkillItem(cat.id, cat.items);
                        }
                      }}
                      placeholder="Add skill..."
                      className="flex-1 px-3 py-2 bg-transparent border text-[13px] focus:outline-none"
                      style={{ borderColor: "var(--theme-line-subtle)" }}
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSkillItem(cat.id, cat.items)}
                      className="px-4 py-2 border text-[12px] font-mono cursor-pointer hover:opacity-85"
                      style={{
                        borderColor: "var(--theme-line)",
                        color: "var(--theme-accent)",
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CREDENTIALS & EXPERTISE TAB */}
        {activeTab === "credentials" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              className="p-6 border space-y-5"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <h2 className="text-[18px]">Certificates</h2>
              <form onSubmit={handleAddCert} className="space-y-3">
                <input
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="Certificate title"
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    value={certIssuer}
                    onChange={(e) => setCertIssuer(e.target.value)}
                    placeholder="Issuer"
                    className="col-span-2 px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                  <input
                    type="number"
                    value={certYear}
                    onChange={(e) => setCertYear(e.target.value)}
                    className="px-3.5 py-2.5 bg-transparent border font-mono text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-[13px] font-medium theme-accent-bg cursor-pointer"
                >
                  Add certificate
                </button>
              </form>

              <div
                className="divide-y pt-2 border-t"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              >
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-[14px]">{cert.title}</p>
                      <p
                        className="font-mono text-[11px]"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteCertificate(cert.id);
                        showToast("Credential removed");
                      }}
                      className="p-2 text-rose-400 cursor-pointer"
                      aria-label={`Delete ${cert.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="p-6 border space-y-5"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <h2 className="text-[18px]">Expertise Areas</h2>
              <form onSubmit={handleAddExpertise} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={expLabel}
                  onChange={(e) => setExpLabel(e.target.value)}
                  placeholder="New expertise area..."
                  className="flex-1 px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-[13px] font-medium theme-accent-bg cursor-pointer whitespace-nowrap"
                >
                  Add
                </button>
              </form>

              <div
                className="divide-y pt-2 border-t"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              >
                {data.expertise.map((item, idx) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <span className="text-[14px]">
                      <span
                        className="font-mono text-[12px] mr-3 tabular-nums"
                        style={{ color: "var(--theme-accent)" }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteExpertise(item.id);
                        showToast("Expertise removed");
                      }}
                      className="p-2 text-rose-400 cursor-pointer"
                      aria-label={`Delete ${item.label}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INBOX TAB */}
        {activeTab === "inbox" && (
          <div className="space-y-4">
            {data.messages.length === 0 ? (
              <div
                className="p-12 border text-center"
                style={{
                  backgroundColor: "var(--theme-surface)",
                  borderColor: "var(--theme-line-subtle)",
                  color: "var(--theme-muted)",
                }}
              >
                Your inbox is empty. Messages sent from the site Contact Drawer
                will appear here.
              </div>
            ) : (
              data.messages.map((msg) => (
                <article
                  key={msg.id}
                  className="p-6 border space-y-4"
                  style={{
                    backgroundColor: "var(--theme-surface)",
                    borderColor: msg.read
                      ? "var(--theme-line-subtle)"
                      : "var(--theme-accent)",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-[18px] font-medium">{msg.name}</h3>
                        <span
                          className="font-mono text-[11px]"
                          style={{ color: "var(--theme-muted)" }}
                        >
                          · {msg.topic}
                        </span>
                        {!msg.read && (
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: "var(--theme-accent)" }}
                          >
                            Unread
                          </span>
                        )}
                      </div>
                      <p
                        className="font-mono text-[12px] mt-0.5"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {msg.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                          msg.topic
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium theme-accent-bg"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Reply
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleMessageRead(msg.id)}
                        className="px-3 py-2 border text-[12px] cursor-pointer"
                        style={{ borderColor: "var(--theme-line-subtle)" }}
                      >
                        {msg.read ? "Mark unread" : "Mark read"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteMessage(msg.id);
                          showToast("Message deleted");
                        }}
                        className="p-2 border text-rose-400 cursor-pointer"
                        style={{ borderColor: "var(--theme-line-subtle)" }}
                        aria-label="Delete message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-[15px] leading-[1.65]"
                    style={{ color: "var(--theme-ink)" }}
                  >
                    {msg.message}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {/* THEME & PROFILE SETTINGS TAB */}
        {activeTab === "settings" && (
          <div className="space-y-6 max-w-3xl">
            <div
              className="p-6 border space-y-5"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <div>
                <h2 className="text-[18px]">Site Color Theme</h2>
                <p
                  className="text-[13px] mt-1"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Pick a curated palette for the public portfolio and admin
                  workspace.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {THEME_OPTIONS.map((th) => {
                  const active = data.settings.theme === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => {
                        setTheme(th.id);
                        showToast(`Applied ${th.name}`);
                      }}
                      className="p-4 border text-left space-y-3 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: th.canvas,
                        borderColor: active
                          ? th.accent
                          : "var(--theme-line-subtle)",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="w-6 h-6 rounded-full border border-white/20"
                          style={{ backgroundColor: th.accent }}
                        />
                        {active && (
                          <Check className="w-4 h-4" style={{ color: th.accent }} />
                        )}
                      </div>
                      <div>
                        <p className="text-[14px] text-white font-medium">
                          {th.name}
                        </p>
                        <p className="text-[12px] text-white/60">{th.nameBn}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t flex items-center justify-between" style={{ borderColor: "var(--theme-line-subtle)" }}>
                <span className="text-[14px]">Default Display Language</span>
                <div
                  className="inline-flex p-0.5 border"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                >
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className="px-3 py-1.5 font-mono text-[12px] cursor-pointer"
                    style={
                      lang === "en"
                        ? {
                            backgroundColor: "var(--theme-accent)",
                            color: "var(--theme-accent-ink)",
                          }
                        : { color: "var(--theme-muted)" }
                    }
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("bn")}
                    className="px-3 py-1.5 text-[12px] cursor-pointer"
                    style={
                      lang === "bn"
                        ? {
                            backgroundColor: "var(--theme-accent)",
                            color: "var(--theme-accent-ink)",
                          }
                        : { color: "var(--theme-muted)" }
                    }
                  >
                    বাংলা
                  </button>
                </div>
              </div>
            </div>

            <div
              className="p-6 border space-y-5"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <h2 className="text-[18px]">Profile & Contact Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    className="block text-[12px] font-mono"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={profileDraft.email ?? data.settings.email}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="block text-[12px] font-mono"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    Location (EN)
                  </label>
                  <input
                    type="text"
                    value={profileDraft.locationEn ?? data.settings.locationEn}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        locationEn: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="block text-[12px] font-mono"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={profileDraft.githubUrl ?? data.settings.githubUrl}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        githubUrl: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="block text-[12px] font-mono"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={profileDraft.linkedinUrl ?? data.settings.linkedinUrl}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        linkedinUrl: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await updateSettings({
                      ...data.settings,
                      ...profileDraft,
                    });
                    if (!res.ok) {
                      showToast(res.error || "Failed to save settings");
                      return;
                    }
                    setProfileDraft({});
                    setSettingsSaved(true);
                    showToast("Settings saved");
                    window.setTimeout(() => setSettingsSaved(false), 1800);
                  }}
                  className="px-6 py-2.5 text-[14px] font-medium theme-accent-bg cursor-pointer"
                >
                  {settingsSaved ? "Saved!" : "Save profile"}
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    await refreshAll();
                    showToast(
                      supabaseConfigured
                        ? "Synced with Supabase"
                        : "Connect Supabase env vars to sync"
                    );
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border text-[13px] cursor-pointer hover:opacity-85"
                  style={{
                    borderColor: "var(--theme-line-subtle)",
                    color: "var(--theme-muted)",
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Refresh live data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Project Modal */}
      {showProjectForm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowProjectForm(false)}
        >
          <form
            onSubmit={handleSaveProject}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[620px] p-6 md:p-8 border space-y-5 my-8"
            style={{
              backgroundColor: "var(--theme-surface)",
              borderColor: "var(--theme-line)",
              color: "var(--theme-ink)",
            }}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--theme-line-subtle)" }}>
              <h2 className="text-[22px] tracking-[-0.02em]">
                {editingId ? "Edit project" : "New project"}
              </h2>
              <button
                type="button"
                onClick={() => setShowProjectForm(false)}
                className="p-2 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Year
                </label>
                <input
                  type="number"
                  value={form.year}
                  onChange={(e) =>
                    setForm({ ...form, year: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 bg-transparent border font-mono text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://.../project-cover.jpg"
                  className="w-full px-3.5 py-2.5 bg-transparent border font-mono text-[13px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.stackText}
                  onChange={(e) =>
                    setForm({ ...form, stackText: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-transparent border font-mono text-[13px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Live URL
                </label>
                <input
                  type="url"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-mono" style={{ color: "var(--theme-muted)" }}>
                  Role
                </label>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 text-[14px] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
              />
              Feature as hero wide showcase card
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowProjectForm(false)}
                className="px-5 py-2.5 border text-[14px] cursor-pointer"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-[14px] font-medium theme-accent-bg cursor-pointer"
              >
                {editingId ? "Save changes" : "Create project"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
