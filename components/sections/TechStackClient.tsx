"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { TechCategory } from "@/lib/data/tech-stack";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { TECH_TRANSLATIONS_BN, toBengaliDigits } from "@/lib/i18n";

interface TechStackClientProps {
  categories: TechCategory[];
}

export function TechStackClient({
  categories: initialCategories,
}: TechStackClientProps) {
  const { lang, t } = useLanguage();
  const { data, hasSynced } = usePortfolioStore();
  const categories = hasSynced ? data.techStack : initialCategories;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full py-20 md:py-24 border-t"
      style={{
        backgroundColor: "var(--theme-surface)",
        borderColor: "var(--theme-line-subtle)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 pb-10 md:pb-12">
          <div className="space-y-3 max-w-2xl">
            <h2
              id="capabilities-heading"
              className={`font-sans ${
                lang === "bn"
                  ? "text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.12] font-semibold"
                  : "text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] tracking-[-0.04em]"
              }`}
              style={{ color: "var(--theme-ink)" }}
            >
              {t.stack.heading}{" "}
              <span
                className={
                  lang === "bn"
                    ? ""
                    : "font-serif italic font-normal tracking-[-0.02em]"
                }
                style={{ color: "var(--theme-accent)" }}
              >
                {t.stack.headingAccent}
              </span>
            </h2>
            <p
              className="text-[15px] md:text-[16px] leading-[1.6] max-w-[54ch]"
              style={{ color: "var(--theme-muted)" }}
            >
              {t.stack.subheading}
            </p>
          </div>
        </div>

        <div
          className="border-t"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          {categories.length === 0 ? (
            <div
              className="py-12 border-b text-[14px]"
              style={{
                color: "var(--theme-muted)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              {lang === "bn"
                ? "এখনো কোনো টেক স্ট্যাক যুক্ত করা হয়নি।"
                : "No skills or tech categories published yet."}
            </div>
          ) : null}
          {categories.map((category) => {
            const tr =
              lang === "bn" ? TECH_TRANSLATIONS_BN[category.id] : undefined;
            const title = tr?.title ?? category.title;
            const summary = tr?.summary ?? category.summary;
            const displayId =
              lang === "bn"
                ? toBengaliDigits(category.display_id)
                : category.display_id;

            return (
              <div
                key={category.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center py-7 md:py-9 border-b transition-colors duration-200 hover:bg-white/[0.03] px-2 md:px-5 -mx-2 md:-mx-5"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              >
                <div
                  className="lg:col-span-1 font-mono text-[13px] tabular-nums transition-colors"
                  style={{ color: "var(--theme-accent)" }}
                >
                  {displayId}
                </div>

                <div className="lg:col-span-5 space-y-1">
                  <h3
                    className="font-sans text-[24px] md:text-[30px] tracking-[-0.03em] leading-tight"
                    style={{ color: "var(--theme-ink)" }}
                  >
                    {title}
                  </h3>
                  {summary && (
                    <p
                      className="text-[14px] max-w-[44ch]"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      {summary}
                    </p>
                  )}
                </div>

                <div
                  className="lg:col-span-5 font-mono text-[13px] md:text-[14px] leading-[1.8]"
                  style={{ color: "var(--theme-ink)" }}
                >
                  {category.items.map((item, i) => (
                    <React.Fragment key={item}>
                      <span className="opacity-90">{item}</span>
                      {i < category.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2.5 opacity-45"
                          style={{ color: "var(--theme-accent)" }}
                        >
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="hidden lg:flex lg:col-span-1 justify-end">
                  <ArrowUpRight
                    className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--theme-accent)" }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
