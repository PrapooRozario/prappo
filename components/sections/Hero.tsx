"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Corner } from "@/components/ui";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { toBengaliDigits } from "@/lib/i18n";

interface HeroProps {
  year: number;
}

export default function Hero({ year }: HeroProps) {
  const { lang, t } = useLanguage();
  const { data } = usePortfolioStore();
  const displayYear = lang === "bn" ? toBengaliDigits(year) : year;
  const location =
    lang === "bn" ? data.settings.locationBn : data.settings.locationEn;

  return (
    <section
      className="relative w-full pt-28 md:pt-36 lg:pt-40 pb-16 md:pb-24 editorial-surface border-b"
      style={{ borderColor: "var(--theme-line-subtle)" }}
    >
      {/* Subtle dual atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[8%] w-[520px] h-[520px] rounded-full blur-[150px]"
        style={{ backgroundColor: "var(--theme-glow)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[4%] w-[360px] h-[360px] rounded-full blur-[130px]"
        style={{ backgroundColor: "var(--theme-glow-secondary)" }}
      />

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-6 md:space-y-8">
              <p
                className="text-[13px] md:text-[14px] tracking-[0.01em] flex flex-wrap items-center gap-x-2.5 gap-y-1"
                style={{ color: "var(--theme-muted)" }}
              >
                <span>{t.hero.metaName}</span>
                <span aria-hidden="true" style={{ color: "var(--theme-accent)" }}>
                  ·
                </span>
                <span>{location}</span>
                <span aria-hidden="true" style={{ color: "var(--theme-accent)" }}>
                  ·
                </span>
                <span className="font-mono text-[12px] tabular-nums">
                  {displayYear}
                </span>
              </p>

              <h1
                className={`font-sans [text-wrap:balance] ${
                  lang === "bn"
                    ? "text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.18] tracking-[-0.01em] font-semibold"
                    : "text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.04em]"
                }`}
                style={{ color: "var(--theme-ink)" }}
              >
                {t.hero.titleBefore}{" "}
                <span
                  className={
                    lang === "bn"
                      ? ""
                      : "font-serif italic font-normal tracking-[-0.02em]"
                  }
                  style={{ color: "var(--theme-accent)" }}
                >
                  {t.hero.titleAccent}
                </span>
                {t.hero.titleAfter ? ` ${t.hero.titleAfter}` : ""}
              </h1>

              <p
                className="max-w-[54ch] text-[16px] md:text-[18px] leading-[1.65]"
                style={{ color: "var(--theme-muted)" }}
              >
                {t.hero.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 px-7 py-3.5 font-medium text-[14px] md:text-[15px] theme-accent-bg transition-colors duration-200 whitespace-nowrap"
              >
                {t.hero.primaryCta}
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-[14px] md:text-[15px] border-b pb-1 transition-colors duration-200 whitespace-nowrap"
                style={{
                  color: "var(--theme-ink)",
                  borderColor: "var(--theme-line)",
                }}
              >
                {t.hero.secondaryCta}
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--theme-accent)" }}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Editorial Portrait Mat */}
          <div className="lg:col-span-5 flex">
            <figure
              className="relative w-full min-h-[360px] sm:min-h-[440px] lg:min-h-[480px] flex flex-col justify-between p-4 md:p-5 group border"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line)",
              }}
            >
              <Corner className="-top-[2px] -left-[2px] theme-accent-text" />
              <Corner className="-top-[2px] -right-[2px] theme-accent-text" />
              <Corner className="-bottom-[2px] -left-[2px] theme-accent-text" />
              <Corner className="-bottom-[2px] -right-[2px] theme-accent-text" />

              <div
                className="relative flex-1 w-full overflow-hidden"
                style={{ backgroundColor: "var(--theme-mat)" }}
              >
                <Image
                  src="/images/prappo.png"
                  alt={t.hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain object-bottom pt-6 px-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <figcaption
                className="pt-4 flex items-center justify-between gap-4 text-[12px] md:text-[13px]"
                style={{ color: "var(--theme-muted)" }}
              >
                <span style={{ color: "var(--theme-ink)" }}>
                  {t.hero.metaName}
                </span>
                <span className="text-[12px]">{t.hero.portraitCaption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
