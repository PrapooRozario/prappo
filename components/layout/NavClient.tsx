"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";

interface NavLinkItem {
  label: string;
  href: string;
}

interface NavClientProps {
  navLinks: readonly NavLinkItem[];
  contactEmail: string;
}

function getLocalizedNavLabel(
  label: string,
  navCopy: { work: string; about: string; contact: string }
) {
  const key = label.trim().toLowerCase();
  if (key === "work") return navCopy.work;
  if (key === "about") return navCopy.about;
  if (key === "contact") return navCopy.contact;
  return label;
}

export default function NavClient({ navLinks }: NavClientProps) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { setCommandOpen, setContactOpen } = usePortfolioStore();
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  const toggleMobile = () => {
    setOpenAtPath((current) => (current === pathname ? null : pathname));
  };

  const closeMobile = () => setOpenAtPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 h-16 md:h-[74px] transition-[background-color,border-color,backdrop-filter] duration-200 border-b backdrop-blur-md"
        style={{
          backgroundColor:
            scrolled || mobileOpen
              ? "color-mix(in srgb, var(--theme-canvas) 92%, transparent)"
              : "color-mix(in srgb, var(--theme-canvas) 55%, transparent)",
          borderColor:
            scrolled || mobileOpen
              ? "var(--theme-line)"
              : "var(--theme-line-subtle)",
        }}
      >
        <div className="max-w-[1440px] mx-auto h-full px-5 md:px-10 flex items-center justify-between gap-6 md:gap-8">
          {/* Zone 1: Single-line wordmark */}
          <Link
            href="/"
            className="font-sans text-[19px] md:text-[21px] tracking-[-0.03em] transition-colors duration-200 whitespace-nowrap shrink-0 hover:opacity-80"
            style={{ color: "var(--theme-ink)" }}
          >
            {t.brand}
          </Link>

          {/* Zone 2: Clean typographic nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map(({ label, href }) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : !href.startsWith("/#") && pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className="relative py-1 text-[14px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 group"
                  style={{
                    color: isActive ? "var(--theme-ink)" : "var(--theme-muted)",
                  }}
                >
                  {getLocalizedNavLabel(label, t.nav)}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] origin-left transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    style={{ backgroundColor: "var(--theme-accent)" }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Command button + EN/BN + Primary CTA */}
          <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command palette"
              className="hidden lg:inline-flex items-center gap-2 px-3 py-2 border text-[12px] font-mono transition-colors cursor-pointer hover:opacity-90"
              style={{
                borderColor: "var(--theme-line-subtle)",
                backgroundColor: "var(--theme-surface)",
                color: "var(--theme-muted)",
              }}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>⌘K</span>
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-0.5 border"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className="px-2.5 py-1.5 text-[12px] font-mono leading-none transition-colors duration-150 whitespace-nowrap cursor-pointer"
                style={
                  lang === "en"
                    ? {
                        backgroundColor: "var(--theme-accent)",
                        color: "var(--theme-accent-ink)",
                        fontWeight: 500,
                      }
                    : { color: "var(--theme-muted)" }
                }
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                aria-pressed={lang === "bn"}
                className="px-2.5 py-1.5 text-[12px] leading-none transition-colors duration-150 whitespace-nowrap cursor-pointer"
                style={
                  lang === "bn"
                    ? {
                        backgroundColor: "var(--theme-accent)",
                        color: "var(--theme-accent-ink)",
                        fontWeight: 500,
                      }
                    : { color: "var(--theme-muted)" }
                }
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium theme-accent-bg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.ctaNav}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors duration-200 cursor-pointer"
              style={{
                borderColor: "var(--theme-line-subtle)",
                color: "var(--theme-ink)",
              }}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 pt-24 px-6 pb-10 flex flex-col justify-between md:hidden"
          style={{
            backgroundColor: "var(--theme-canvas)",
            color: "var(--theme-ink)",
          }}
        >
          <nav
            className="flex flex-col border-t border-b"
            style={{ borderColor: "var(--theme-line-subtle)" }}
          >
            {[
              ...navLinks,
              { label: "Admin", href: "/admin/dashboard" },
            ].map(({ label, href }, idx) => (
              <Link
                key={href}
                href={href}
                onClick={closeMobile}
                className="py-5 flex items-baseline justify-between border-b last:border-b-0 transition-colors"
                style={{ borderColor: "var(--theme-line-subtle)" }}
              >
                <span className="font-sans text-[28px] tracking-[-0.03em]">
                  {getLocalizedNavLabel(label, t.nav)}
                </span>
                <span
                  className="font-mono text-[12px] tabular-nums"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                closeMobile();
                setContactOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 font-medium text-[15px] theme-accent-bg cursor-pointer"
            >
              {t.ctaNav}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                closeMobile();
                setCommandOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 border text-[13px] font-mono cursor-pointer"
              style={{
                borderColor: "var(--theme-line-subtle)",
                color: "var(--theme-muted)",
              }}
            >
              <Search className="w-3.5 h-3.5" />
              Search &amp; Themes
            </button>
          </div>
        </div>
      )}
    </>
  );
}
