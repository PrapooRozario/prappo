"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Corner } from "@/components/ui";
import { CertRow } from "@/components/ui/CertRow";
import { FaqSection } from "@/components/sections/FaqSection";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import {
  CERT_TRANSLATIONS_BN,
  EXPERTISE_BN,
  toBengaliDigits,
} from "@/lib/i18n";
import type { Certificate } from "@/lib/data/certificates";
import type { Expertise } from "@/lib/data/expertise";

interface AboutClientProps {
  certificates: Certificate[];
  expertise: Expertise[];
  contactEmail: string;
}

export function AboutClient({
  certificates: initialCertificates,
  expertise: initialExpertise,
}: AboutClientProps) {
  const { lang, t } = useLanguage();
  const { data, hasSynced, setContactOpen } = usePortfolioStore();
  const certificates = hasSynced ? data.certificates : initialCertificates;
  const expertise = hasSynced ? data.expertise : initialExpertise;
  const location =
    lang === "bn" ? data.settings.locationBn : data.settings.locationEn;
  const availability =
    lang === "bn" ? data.settings.availabilityBn : data.settings.availabilityEn;

  return (
    <div
      id="top"
      className="pt-28 md:pt-36 pb-16 min-h-screen"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-20 md:space-y-24">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p
                className="text-[13px] md:text-[14px]"
                style={{ color: "var(--theme-muted)" }}
              >
                {t.about.eyebrow}{" "}
                <span className="mx-1.5" style={{ color: "var(--theme-accent)" }}>
                  ·
                </span>{" "}
                {location}
              </p>

              <h1
                className={`font-sans [text-wrap:balance] ${
                  lang === "bn"
                    ? "text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.18] font-semibold"
                    : "text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] tracking-[-0.04em]"
                }`}
                style={{ color: "var(--theme-ink)" }}
              >
                {t.about.introBefore}
                <span
                  className={
                    lang === "bn" ? "" : "font-serif italic font-normal"
                  }
                  style={{ color: "var(--theme-accent)" }}
                >
                  {t.about.introAmp}
                </span>
                {t.about.introAfter}
              </h1>
            </div>

            <div className="space-y-6 max-w-[60ch]">
              <p
                className="text-[17px] md:text-[18px] leading-[1.65]"
                style={{ color: "var(--theme-muted)" }}
              >
                {t.about.bio}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 font-medium text-[14px] theme-accent-bg transition-colors cursor-pointer"
                >
                  {t.about.workTogether}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-[14px] border-b pb-1 transition-colors"
                  style={{
                    color: "var(--theme-ink)",
                    borderColor: "var(--theme-line)",
                  }}
                >
                  {t.about.viewWork}
                </Link>
              </div>
            </div>
          </div>

          <figure
            className="lg:col-span-4 relative flex flex-col border p-4 min-h-[360px] lg:min-h-full"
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
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-contain object-bottom pt-6 px-4"
              />
            </div>
            <figcaption
              className="pt-3.5 text-[12px] flex justify-between"
              style={{ color: "var(--theme-muted)" }}
            >
              <span style={{ color: "var(--theme-ink)" }}>
                {t.hero.metaName}
              </span>
              <span>{t.about.portraitCaption}</span>
            </figcaption>
          </figure>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className="border p-8 md:p-10 flex flex-col justify-between gap-10"
            style={{
              backgroundColor: "var(--theme-surface)",
              borderColor: "var(--theme-line-subtle)",
            }}
          >
            <h2
              className="text-[13px]"
              style={{ color: "var(--theme-muted)" }}
            >
              {t.about.philosophyTitle}
            </h2>
            <blockquote
              className={`text-[23px] md:text-[27px] leading-[1.35] ${
                lang === "bn" ? "font-sans font-medium" : "font-serif italic"
              }`}
              style={{ color: "var(--theme-ink)" }}
            >
              &ldquo;{t.about.philosophyQuote}&rdquo;
            </blockquote>
            <p className="text-[13px]" style={{ color: "var(--theme-muted)" }}>
              {location} · {availability}
            </p>
          </div>

          <div
            className="border p-8 md:p-10 flex flex-col justify-between gap-6"
            style={{
              backgroundColor: "var(--theme-surface)",
              borderColor: "var(--theme-line-subtle)",
            }}
          >
            <h2
              className="text-[13px]"
              style={{ color: "var(--theme-muted)" }}
            >
              {t.about.expertiseTitle}
            </h2>
            <ul
              className="border-t"
              style={{ borderColor: "var(--theme-line-subtle)" }}
            >
              {expertise.length === 0 && (
                <li
                  className="py-4 border-b text-[14px]"
                  style={{
                    color: "var(--theme-muted)",
                    borderColor: "var(--theme-line-subtle)",
                  }}
                >
                  {lang === "bn"
                    ? "এখনো কোনো এক্সপার্টিজ যুক্ত করা হয়নি।"
                    : "No expertise entries published yet."}
                </li>
              )}
              {expertise.map((item, i) => {
                const label =
                  lang === "bn"
                    ? EXPERTISE_BN[item.id] ?? item.label
                    : item.label;
                const num = String(i + 1).padStart(2, "0");
                return (
                  <li
                    key={item.id}
                    className="py-3.5 border-b flex items-baseline justify-between gap-4 text-[14px] md:text-[15px]"
                    style={{ borderColor: "var(--theme-line-subtle)" }}
                  >
                    <span style={{ color: "var(--theme-ink)" }}>{label}</span>
                    <span
                      className="font-mono text-[12px] tabular-nums shrink-0"
                      style={{ color: "var(--theme-accent)" }}
                    >
                      {lang === "bn" ? toBengaliDigits(num) : num}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="credentials-heading" className="space-y-8">
          <div
            className="pb-6 border-b"
            style={{ borderColor: "var(--theme-line-subtle)" }}
          >
            <h2
              id="credentials-heading"
              className={`font-sans ${
                lang === "bn"
                  ? "text-[clamp(2rem,4vw,3.25rem)] leading-[1.15] font-semibold"
                  : "text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[-0.04em]"
              }`}
              style={{ color: "var(--theme-ink)" }}
            >
              {t.about.credentialsHeading}{" "}
              <span
                className={
                  lang === "bn"
                    ? ""
                    : "font-serif italic font-normal tracking-[-0.02em]"
                }
                style={{ color: "var(--theme-accent)" }}
              >
                {t.about.credentialsAccent}
              </span>
            </h2>
          </div>

          <div>
            {certificates.length === 0 && (
              <p
                className="py-8 border-b text-[14px]"
                style={{
                  color: "var(--theme-muted)",
                  borderColor: "var(--theme-line-subtle)",
                }}
              >
                {lang === "bn"
                  ? "এখনো কোনো সার্টিফিকেট যুক্ত করা হয়নি।"
                  : "No credentials published yet."}
              </p>
            )}
            {certificates.map((cert) => {
              const tr =
                lang === "bn" ? CERT_TRANSLATIONS_BN[cert.id] : undefined;
              return (
                <CertRow
                  key={cert.id}
                  cert={{
                    year:
                      lang === "bn" ? toBengaliDigits(cert.year) : cert.year,
                    title: tr?.title ?? cert.title,
                    issuer: tr?.issuer ?? cert.issuer,
                    image: cert.image,
                  }}
                />
              );
            })}
          </div>
        </section>

        <FaqSection />
      </div>
    </div>
  );
}
