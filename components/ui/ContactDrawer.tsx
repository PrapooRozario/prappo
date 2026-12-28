"use client";

import { useEffect, useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { useLanguage } from "@/components/LanguageProvider";
import type { InquiryMessage } from "@/lib/portfolio-types";

const TOPICS: InquiryMessage["topic"][] = [
  "Project",
  "Freelance",
  "Full-time",
  "Collaboration",
];

const TOPIC_BN: Record<InquiryMessage["topic"], string> = {
  Project: "প্রজেক্ট",
  Freelance: "ফ্রিল্যান্স",
  "Full-time": "ফুল-টাইম",
  Collaboration: "কোলাবোরেশন",
};

export function ContactDrawer() {
  const { data, contactOpen, setContactOpen, submitMessage } =
    usePortfolioStore();
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<InquiryMessage["topic"]>("Project");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [contactOpen, setContactOpen]);

  if (!contactOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setError(null);
    const result = await submitMessage({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(
        result.error ||
          (lang === "bn"
            ? "বার্তা পাঠানো যায়নি। অনুগ্রহ করে সরাসরি ইমেইল করুন।"
            : "Could not send message right now. Please email directly.")
      );
      return;
    }
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleClose = () => {
    setContactOpen(false);
    setTimeout(() => setSent(false), 200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact inquiry"
      className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[460px] h-full flex flex-col overflow-y-auto p-6 md:p-8 shadow-2xl"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderLeft: "1px solid var(--theme-line)",
          color: "var(--theme-ink)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between pb-6 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <div>
            <h2 className="text-[22px] tracking-[-0.02em]">
              {lang === "bn" ? "একটি বার্তা পাঠান" : "Send a message"}
            </h2>
            <p
              className="text-[13px] mt-1"
              style={{ color: "var(--theme-muted)" }}
            >
              {lang === "bn"
                ? "সরাসরি ইনবক্সে পৌঁছে যাবে"
                : "Delivered straight to the studio inbox"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact drawer"
            className="w-10 h-10 flex items-center justify-center border cursor-pointer hover:opacity-80"
            style={{ borderColor: "var(--theme-line-subtle)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {sent ? (
          <div className="flex-1 flex flex-col items-start justify-center gap-5 py-12">
            <CheckCircle2
              className="w-10 h-10"
              style={{ color: "var(--theme-accent)" }}
            />
            <div className="space-y-2">
              <h3 className="text-[24px] tracking-[-0.02em]">
                {lang === "bn" ? "বার্তা পাঠানো হয়েছে!" : "Message received."}
              </h3>
              <p
                className="text-[15px] leading-[1.6]"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn"
                  ? "ধন্যবাদ! আপনার বার্তাটি অ্যাডমিন ড্যাশবোর্ডের ইনবক্সে যুক্ত হয়েছে।"
                  : "Thanks for reaching out. Your note is now visible in the Admin Inbox."}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-3 text-[14px] font-medium theme-accent-bg transition-colors cursor-pointer"
            >
              {lang === "bn" ? "সম্পন্ন" : "Done"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5 pt-6">
            <div className="space-y-2">
              <label
                className="block text-[12px] font-mono"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn" ? "বিষয়" : "Inquiry type"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TOPICS.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className="px-3 py-2.5 text-[13px] border text-left transition-colors cursor-pointer"
                      style={
                        active
                          ? {
                              backgroundColor: "var(--theme-accent)",
                              color: "var(--theme-accent-ink)",
                              borderColor: "var(--theme-accent)",
                              fontWeight: 500,
                            }
                          : {
                              borderColor: "var(--theme-line-subtle)",
                              color: "var(--theme-muted)",
                            }
                      }
                    >
                      {lang === "bn" ? TOPIC_BN[item] : item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-name"
                className="block text-[12px] font-mono"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn" ? "আপনার নাম" : "Name"}
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "bn" ? "রাফি আহমেদ" : "Alex Morgan"}
                className="w-full px-3.5 py-3 bg-transparent border text-[14px] focus:outline-none"
                style={{
                  borderColor: "var(--theme-line-subtle)",
                  color: "var(--theme-ink)",
                }}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-email"
                className="block text-[12px] font-mono"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn" ? "ইমেইল" : "Email"}
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-3 bg-transparent border text-[14px] focus:outline-none"
                style={{
                  borderColor: "var(--theme-line-subtle)",
                  color: "var(--theme-ink)",
                }}
              />
            </div>

            <div className="space-y-2 flex-1">
              <label
                htmlFor="inquiry-message"
                className="block text-[12px] font-mono"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn" ? "প্রজেক্টের বিবরণ" : "Message"}
              </label>
              <textarea
                id="inquiry-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "আপনার প্রজেক্ট বা সময়সীমা সম্পর্কে সংক্ষেপে লিখুন..."
                    : "Tell me a bit about your project, goals, or timeline..."
                }
                className="w-full px-3.5 py-3 bg-transparent border text-[14px] leading-[1.6] focus:outline-none resize-none"
                style={{
                  borderColor: "var(--theme-line-subtle)",
                  color: "var(--theme-ink)",
                }}
              />
            </div>

            <div className="pt-2 space-y-3">
              {error && (
                <p
                  role="alert"
                  className="text-[13px] px-3 py-2 border border-red-400/40 bg-red-500/10 text-red-200"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-[14px] font-medium theme-accent-bg transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting
                  ? lang === "bn"
                    ? "পাঠানো হচ্ছে..."
                    : "Sending..."
                  : lang === "bn"
                  ? "বার্তা পাঠান"
                  : "Send message"}
              </button>
              <p
                className="text-[12px] text-center"
                style={{ color: "var(--theme-muted)" }}
              >
                {lang === "bn" ? "অথবা ইমেইল করুন: " : "Or email directly: "}
                <a
                  href={`mailto:${data.settings.email}`}
                  className="underline"
                  style={{ color: "var(--theme-accent)" }}
                >
                  {data.settings.email}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
