"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight, X, Code2 } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import {
  CATEGORY_BN,
  PROJECT_TRANSLATIONS_BN,
  toBengaliDigits,
} from "@/lib/i18n";

interface WorkShowcaseProps {
  projects: Project[];
  showArchiveLink?: boolean;
  isArchive?: boolean;
  showFilters?: boolean;
}

export default function WorkShowcase({
  projects: initialProjects,
  showArchiveLink = true,
  isArchive = false,
  showFilters = true,
}: WorkShowcaseProps) {
  const { lang, t } = useLanguage();
  const { data, hasSynced } = usePortfolioStore();
  const projects = hasSynced ? data.projects : initialProjects;

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const activeProject =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, filtered.length]);

  const markBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const localizeProject = (project: Project) => {
    if (lang !== "bn") {
      return {
        title: project.title,
        category: project.category,
        description: project.description ?? "",
        role: project.role ?? "Full-Stack Developer",
        outcome: project.outcome ?? "",
        number: project.number,
        year: String(project.year),
      };
    }
    const tr = PROJECT_TRANSLATIONS_BN[project.slug];
    return {
      title: tr?.title ?? project.title,
      category: tr?.category ?? CATEGORY_BN[project.category] ?? project.category,
      description: tr?.description ?? project.description ?? "",
      role: tr?.role ?? project.role ?? "ফুল-স্ট্যাক ডেভেলপার",
      outcome: tr?.outcome ?? project.outcome ?? "",
      number: toBengaliDigits(project.number),
      year: toBengaliDigits(project.year),
    };
  };

  const heading = isArchive ? t.work.archiveHeading : t.work.heading;
  const subheading = isArchive ? t.work.archiveSubheading : t.work.subheading;

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative w-full py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Section Header + Interactive Filter Controls */}
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <div className="space-y-3 max-w-2xl">
            <h2
              id="selected-work-heading"
              className={`font-sans ${
                lang === "bn"
                  ? "text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.12] font-semibold"
                  : "text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] tracking-[-0.04em]"
              }`}
              style={{ color: "var(--theme-ink)" }}
            >
              {heading}{" "}
              <span
                className={
                  lang === "bn"
                    ? ""
                    : "font-serif italic font-normal tracking-[-0.02em]"
                }
                style={{ color: "var(--theme-accent)" }}
              >
                {t.work.headingAccent}
              </span>
            </h2>
            <p
              className="text-[15px] md:text-[16px] leading-[1.6] max-w-[56ch]"
              style={{ color: "var(--theme-muted)" }}
            >
              {subheading}
            </p>
          </div>

          {showFilters && categories.length > 2 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 border self-start lg:self-end"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const label = lang === "bn" ? CATEGORY_BN[cat] ?? cat : cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(cat);
                      setSelectedIndex(null);
                    }}
                    className="px-3.5 py-2 text-[12px] md:text-[13px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
                    style={
                      isActive
                        ? {
                            backgroundColor: "var(--theme-accent)",
                            color: "var(--theme-accent-ink)",
                            fontWeight: 500,
                          }
                        : { color: "var(--theme-muted)" }
                    }
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Bento Showcase Grid */}
        {filtered.length === 0 ? (
          <div
            className="py-20 text-center border-b"
            style={{
              color: "var(--theme-muted)",
              borderColor: "var(--theme-line-subtle)",
            }}
          >
            {t.work.empty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-12 pt-10 md:pt-12">
            {filtered.map((project, idx) => {
              const isHeroTile =
                activeCategory === "All" && idx === 0 && project.featured;
              const isBroken = !project.image || brokenImages[project.id];
              const localized = localizeProject(project);

              return (
                <article
                  key={project.id}
                  className={isHeroTile ? "md:col-span-2" : "md:col-span-1"}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="group w-full text-left flex flex-col gap-5 cursor-pointer"
                    aria-label={localized.title}
                  >
                    <div
                      className={`relative w-full overflow-hidden border transition-colors duration-300 ${
                        isHeroTile ? "aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                      style={{
                        backgroundColor: "var(--theme-surface)",
                        borderColor: "var(--theme-line-subtle)",
                      }}
                    >
                      {!isBroken && project.image ? (
                        <Image
                          src={project.image}
                          alt={localized.title}
                          fill
                          sizes={
                            isHeroTile
                              ? "(max-width: 768px) 100vw, 1360px"
                              : "(max-width: 768px) 100vw, 50vw"
                          }
                          referrerPolicy="no-referrer"
                          onError={() => markBroken(project.id)}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8"
                          style={{ backgroundColor: "var(--theme-elevated)" }}
                        >
                          <Code2
                            className="w-8 h-8"
                            style={{ color: "var(--theme-accent)" }}
                            aria-hidden="true"
                          />
                          <span
                            className="font-sans text-[28px] tracking-[-0.03em]"
                            style={{ color: "var(--theme-ink)" }}
                          >
                            {localized.title}
                          </span>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-45 group-hover:opacity-80 transition-opacity duration-300"
                      />

                      <div
                        className="absolute right-4 bottom-4 md:right-6 md:bottom-6 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center border transition-all duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: "rgba(7,17,16,0.85)",
                          borderColor: "var(--theme-line)",
                          color: "var(--theme-accent)",
                        }}
                      >
                        <ArrowUpRight
                          className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div
                        className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] tabular-nums"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        <span style={{ color: "var(--theme-accent)" }}>
                          {localized.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{localized.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{localized.year}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className={`font-sans tracking-[-0.03em] transition-opacity duration-200 group-hover:opacity-85 ${
                            isHeroTile
                              ? "text-[26px] md:text-[36px]"
                              : "text-[23px] md:text-[28px]"
                          }`}
                          style={{ color: "var(--theme-ink)" }}
                        >
                          {localized.title}
                        </h3>
                        <span
                          className="hidden sm:inline text-[13px] whitespace-nowrap shrink-0"
                          style={{ color: "var(--theme-muted)" }}
                        >
                          {t.work.viewCaseStudy}
                        </span>
                      </div>

                      {localized.description && (
                        <p
                          className="text-[14px] md:text-[15px] leading-[1.6] max-w-[66ch] line-clamp-2"
                          style={{ color: "var(--theme-muted)" }}
                        >
                          {localized.description}
                        </p>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {showArchiveLink && (
          <div
            className="mt-14 pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ borderColor: "var(--theme-line-subtle)" }}
          >
            <p className="text-[14px]" style={{ color: "var(--theme-muted)" }}>
              {t.work.showing}{" "}
              <span
                className="font-mono tabular-nums"
                style={{ color: "var(--theme-ink)" }}
              >
                {lang === "bn"
                  ? toBengaliDigits(filtered.length)
                  : filtered.length}
              </span>{" "}
              {t.work.curatedBuilds}
            </p>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-[14px] md:text-[15px] border-b pb-1 transition-colors duration-200 whitespace-nowrap"
              style={{
                color: "var(--theme-ink)",
                borderColor: "var(--theme-line)",
              }}
            >
              {t.work.archiveLink}
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--theme-accent)" }}
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>

      {/* Fullscreen Case Study Lightbox Modal */}
      {activeProject &&
        selectedIndex !== null &&
        (() => {
          const localized = localizeProject(activeProject);
          const totalLabel =
            lang === "bn"
              ? toBengaliDigits(String(filtered.length).padStart(2, "0"))
              : String(filtered.length).padStart(2, "0");

          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              className="fixed inset-0 z-50 backdrop-blur-md overflow-y-auto"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--theme-canvas) 96%, transparent)",
              }}
              onClick={() => setSelectedIndex(null)}
            >
              <div
                className="min-h-screen max-w-[1200px] mx-auto px-5 md:px-10 py-6 md:py-10 flex flex-col justify-between gap-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="flex items-center justify-between gap-4 border-b pb-5"
                  style={{ borderColor: "var(--theme-line-subtle)" }}
                >
                  <div
                    className="font-mono text-[12px] tabular-nums"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    <span style={{ color: "var(--theme-accent)" }}>
                      {localized.number}
                    </span>
                    {" / "}
                    {totalLabel}
                    {" · "}
                    {localized.category}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filtered.length) %
                            filtered.length
                        )
                      }
                      aria-label={t.work.prevProject}
                      className="inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer"
                      style={{
                        borderColor: "var(--theme-line-subtle)",
                        color: "var(--theme-ink)",
                      }}
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filtered.length)
                      }
                      aria-label={t.work.nextProject}
                      className="inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer"
                      style={{
                        borderColor: "var(--theme-line-subtle)",
                        color: "var(--theme-ink)",
                      }}
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label={t.work.closeCaseStudy}
                      className="ml-2 inline-flex items-center justify-center w-10 h-10 theme-accent-bg transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  className="relative w-full aspect-[16/9] border overflow-hidden"
                  style={{
                    backgroundColor: "var(--theme-surface)",
                    borderColor: "var(--theme-line)",
                  }}
                >
                  {activeProject.image && !brokenImages[activeProject.id] ? (
                    <Image
                      src={activeProject.image}
                      alt={localized.title}
                      fill
                      sizes="(max-width: 1200px) 100vw, 1120px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center font-sans text-3xl"
                      style={{ color: "var(--theme-ink)" }}
                    >
                      {localized.title}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-8">
                  <div className="lg:col-span-7 space-y-5">
                    <h2
                      id="lightbox-title"
                      className="font-sans text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] tracking-[-0.03em]"
                      style={{ color: "var(--theme-ink)" }}
                    >
                      {localized.title}
                    </h2>
                    <p
                      className="text-[16px] leading-[1.65] max-w-[60ch] opacity-90"
                      style={{ color: "var(--theme-ink)" }}
                    >
                      {localized.description}
                    </p>
                    {localized.outcome && (
                      <p
                        className="text-[15px] leading-[1.6] pt-3 border-t"
                        style={{
                          color: "var(--theme-muted)",
                          borderColor: "var(--theme-line-subtle)",
                        }}
                      >
                        <span
                          className="font-medium"
                          style={{ color: "var(--theme-accent)" }}
                        >
                          {t.work.outcome}:{" "}
                        </span>
                        {localized.outcome}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      {activeProject.url && (
                        <a
                          href={activeProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 font-medium text-[14px] theme-accent-bg transition-colors whitespace-nowrap"
                        >
                          {t.work.visitProject}
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {activeProject.repoUrl && (
                        <a
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 border text-[14px] transition-colors whitespace-nowrap"
                          style={{
                            borderColor: "var(--theme-line)",
                            color: "var(--theme-ink)",
                          }}
                        >
                          {t.work.viewSource}
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <dl
                    className="lg:col-span-5 space-y-5 border-t lg:border-t-0 lg:border-l pt-6 lg:pt-0 lg:pl-8 text-[14px]"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  >
                    <div
                      className="flex justify-between gap-4 border-b pb-3.5"
                      style={{ borderColor: "var(--theme-line-subtle)" }}
                    >
                      <dt style={{ color: "var(--theme-muted)" }}>
                        {t.work.role}
                      </dt>
                      <dd
                        className="text-right"
                        style={{ color: "var(--theme-ink)" }}
                      >
                        {localized.role}
                      </dd>
                    </div>
                    <div
                      className="flex justify-between gap-4 border-b pb-3.5"
                      style={{ borderColor: "var(--theme-line-subtle)" }}
                    >
                      <dt style={{ color: "var(--theme-muted)" }}>
                        {t.work.discipline}
                      </dt>
                      <dd
                        className="text-right"
                        style={{ color: "var(--theme-ink)" }}
                      >
                        {localized.category}
                      </dd>
                    </div>
                    <div
                      className="flex justify-between gap-4 border-b pb-3.5"
                      style={{ borderColor: "var(--theme-line-subtle)" }}
                    >
                      <dt style={{ color: "var(--theme-muted)" }}>
                        {t.work.year}
                      </dt>
                      <dd
                        className="font-mono tabular-nums text-right"
                        style={{ color: "var(--theme-ink)" }}
                      >
                        {localized.year}
                      </dd>
                    </div>
                    {activeProject.stack && activeProject.stack.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <dt style={{ color: "var(--theme-muted)" }}>
                          {t.work.stack}
                        </dt>
                        <dd
                          className="font-mono text-[13px] leading-[1.7]"
                          style={{ color: "var(--theme-ink)" }}
                        >
                          {activeProject.stack.join(" · ")}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            </div>
          );
        })()}
    </section>
  );
}
