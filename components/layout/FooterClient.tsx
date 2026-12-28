"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavLink } from "@/lib/data/nav-links";
import type { SocialLink } from "@/lib/data/social-links";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { toBengaliDigits } from "@/lib/i18n";
import { FooterEmailAction } from "./FooterEmailAction";
import { DhakaClock } from "@/components/ui/DhakaClock";

interface FooterClientProps {
  navLinks: NavLink[];
  socialLinks: SocialLink[];
  contactEmail: string;
  year: number;
}

function getLocalizedNav(
  label: string,
  nav: { work: string; about: string; contact: string }
) {
  const key = label.trim().toLowerCase();
  if (key === "work") return nav.work;
  if (key === "about") return nav.about;
  if (key === "contact") return nav.contact;
  return label;
}

export function FooterClient({
  navLinks,
  socialLinks,
  contactEmail: fallbackEmail,
  year,
}: FooterClientProps) {
  const { lang, t } = useLanguage();
  const { data, hasSynced } = usePortfolioStore();
  const contactEmail = hasSynced ? data.settings.email : fallbackEmail;
  const displayYear = lang === "bn" ? toBengaliDigits(year) : year;

  return (
    <footer
      id="contact"
      className="relative w-full border-t mt-16 md:mt-24"
      style={{
        backgroundColor: "var(--theme-surface)",
        color: "var(--theme-ink)",
        borderColor: "var(--theme-line-subtle)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-10">
        <div
          className="flex flex-col gap-7 pb-16 md:pb-20 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <p
            className="text-[13px] md:text-[14px]"
            style={{ color: "var(--theme-muted)" }}
          >
            {t.footer.eyebrow}
          </p>

          <h2
            className={`font-sans max-w-4xl [text-wrap:balance] ${
              lang === "bn"
                ? "text-[clamp(2.2rem,4.8vw,4.25rem)] leading-[1.16] font-semibold"
                : "text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.0] tracking-[-0.04em]"
            }`}
            style={{ color: "var(--theme-ink)" }}
          >
            {t.footer.titleBefore}{" "}
            <span
              className={
                lang === "bn"
                  ? ""
                  : "font-serif italic font-normal tracking-[-0.02em]"
              }
              style={{ color: "var(--theme-accent)" }}
            >
              {t.footer.titleAccent}
            </span>{" "}
            {t.footer.titleAfter}
          </h2>

          <FooterEmailAction email={contactEmail} />
        </div>

        <div
          className="grid grid-cols-2 md:grid-cols-12 gap-10 py-12 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <div className="md:col-span-3 space-y-4">
            <h3
              className="text-[13px]"
              style={{ color: "var(--theme-muted)" }}
            >
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-[15px]" aria-label="Site links">
              {navLinks.map(({ id, label, href }) => (
                <li key={id}>
                  <Link
                    href={href}
                    className="transition-opacity duration-200 hover:opacity-75"
                  >
                    {getLocalizedNav(label, t.nav)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin/dashboard"
                  className="transition-opacity duration-200 hover:opacity-100 opacity-75"
                  style={{ color: "var(--theme-accent)" }}
                >
                  {lang === "bn" ? "অ্যাডমিন" : "Admin"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3
              className="text-[13px]"
              style={{ color: "var(--theme-muted)" }}
            >
              {t.footer.connect}
            </h3>
            <ul className="space-y-2.5 text-[15px]" aria-label="Social links">
              {socialLinks.length === 0 && (
                <li className="text-[13px]" style={{ color: "var(--theme-muted)" }}>
                  —
                </li>
              )}
              {socialLinks.map(({ id, label, href }) => (
                <li key={id}>
                  <a
                    href={
                      label === "GitHub"
                        ? data.settings.githubUrl || href
                        : label === "LinkedIn"
                        ? data.settings.linkedinUrl || href
                        : href
                    }
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-80"
                  >
                    <span>
                      {lang === "bn"
                        ? t.footer.socialLabels[label] ?? label
                        : label}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--theme-accent)" }}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-5 flex md:justify-end items-end">
            <DhakaClock />
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px]"
          style={{ color: "var(--theme-muted)" }}
        >
          <p className="font-mono text-[12px] tabular-nums">
            © {displayYear} {t.brand}. {t.footer.rights}
          </p>
          <a
            href="#top"
            className="transition-opacity duration-200 hover:opacity-100"
            style={{ color: "var(--theme-ink)" }}
          >
            {t.footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
