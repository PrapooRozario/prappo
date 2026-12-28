"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { FAQ_ITEMS } from "@/lib/seo";

export function FaqSection() {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="space-y-8"
    >
      <div
        className="pb-6 border-b"
        style={{ borderColor: "var(--theme-line-subtle)" }}
      >
        <h2
          id="faq-heading"
          className={`font-sans ${
            lang === "bn"
              ? "text-[clamp(2rem,4vw,3.25rem)] leading-[1.15] font-semibold"
              : "text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[-0.04em]"
          }`}
          style={{ color: "var(--theme-ink)" }}
        >
          {lang === "bn" ? "সাধারণ " : "Common "}
          <span
            className={
              lang === "bn"
                ? ""
                : "font-serif italic font-normal tracking-[-0.02em]"
            }
            style={{ color: "var(--theme-accent)" }}
          >
            {lang === "bn" ? "প্রশ্নোত্তর" : "questions"}
          </span>
        </h2>
      </div>

      <div
        className="border-t"
        style={{ borderColor: "var(--theme-line-subtle)" }}
      >
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const question = lang === "bn" ? item.qBn : item.qEn;
          const answer = lang === "bn" ? item.aBn : item.aEn;

          return (
            <div
              key={item.id}
              className="border-b"
              style={{ borderColor: "var(--theme-line-subtle)" }}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer hover:opacity-85 transition-opacity"
                >
                  <span
                    className="text-[18px] md:text-[21px] tracking-[-0.02em] leading-snug"
                    style={{ color: "var(--theme-ink)" }}
                  >
                    {question}
                  </span>
                  <span
                    className="shrink-0"
                    style={{ color: "var(--theme-accent)" }}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </span>
                </button>
              </h3>
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                hidden={!isOpen}
                className="pb-6 pr-8"
              >
                <p
                  className="text-[15px] md:text-[16px] leading-[1.65] max-w-[70ch]"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
