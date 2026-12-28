"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function WorkBackLink() {
  const { t } = useLanguage();
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2 text-[13px] transition-opacity hover:opacity-100 opacity-80"
      style={{ color: "var(--theme-muted)" }}
    >
      <ArrowLeft
        className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
        style={{ color: "var(--theme-accent)" }}
        aria-hidden="true"
      />
      {t.work.backToOverview}
    </Link>
  );
}
