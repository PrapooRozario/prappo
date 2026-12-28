"use client";

import { useState } from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";

interface FooterEmailActionProps {
  email: string;
}

export function FooterEmailAction({ email }: FooterEmailActionProps) {
  const { t } = useLanguage();
  const { setContactOpen } = usePortfolioStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <button
        type="button"
        onClick={() => setContactOpen(true)}
        className="group inline-flex items-center gap-3 px-7 py-4 font-medium text-[15px] theme-accent-bg transition-colors duration-200 whitespace-nowrap cursor-pointer"
      >
        {t.footer.startChat}
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2.5 px-6 py-4 border font-mono text-[13px] transition-colors duration-200 whitespace-nowrap cursor-pointer hover:opacity-90"
        style={{
          borderColor: "var(--theme-line)",
          color: "var(--theme-ink)",
        }}
      >
        {copied ? (
          <>
            <Check
              className="w-4 h-4"
              style={{ color: "var(--theme-accent)" }}
              aria-hidden="true"
            />
            {t.footer.copiedLabel} {email}
          </>
        ) : (
          <>
            <Copy
              className="w-4 h-4"
              style={{ color: "var(--theme-muted)" }}
              aria-hidden="true"
            />
            {t.footer.copyLabel} {email}
          </>
        )}
      </button>
    </div>
  );
}
