"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Home,
  Briefcase,
  User,
  LayoutDashboard,
  Palette,
  Languages,
  Mail,
  Copy,
  X,
  Check,
} from "lucide-react";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { THEME_OPTIONS } from "@/lib/portfolio-types";

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    data,
    commandOpen,
    setCommandOpen,
    setContactOpen,
    setTheme,
  } = usePortfolioStore();
  const { lang, setLang } = useLanguage();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCommandOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [commandOpen, setCommandOpen]);

  const actions = useMemo<CommandAction[]>(() => {
    const close = () => {
      setCommandOpen(false);
      setQuery("");
    };

    const nav: CommandAction[] = [
      {
        id: "nav-home",
        group: lang === "bn" ? "নেভিগেশন" : "Navigate",
        label: lang === "bn" ? "হোম" : "Go to Home",
        hint: "/",
        icon: <Home className="w-4 h-4" />,
        run: () => {
          router.push("/");
          close();
        },
      },
      {
        id: "nav-work",
        group: lang === "bn" ? "নেভিগেশন" : "Navigate",
        label: lang === "bn" ? "সকল কাজ" : "Open Work Archive",
        hint: "/work",
        icon: <Briefcase className="w-4 h-4" />,
        run: () => {
          router.push("/work");
          close();
        },
      },
      {
        id: "nav-about",
        group: lang === "bn" ? "নেভিগেশন" : "Navigate",
        label: lang === "bn" ? "আমার সম্পর্কে" : "About Prappo",
        hint: "/about",
        icon: <User className="w-4 h-4" />,
        run: () => {
          router.push("/about");
          close();
        },
      },
      {
        id: "nav-admin",
        group: lang === "bn" ? "নেভিগেশন" : "Navigate",
        label: lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Open Admin Dashboard",
        hint: "/admin",
        icon: <LayoutDashboard className="w-4 h-4" />,
        run: () => {
          router.push("/admin/dashboard");
          close();
        },
      },
    ];

    const quick: CommandAction[] = [
      {
        id: "act-contact",
        group: lang === "bn" ? "দ্রুত কাজ" : "Quick Actions",
        label: lang === "bn" ? "বার্তা পাঠান" : "Send a message",
        icon: <Mail className="w-4 h-4" />,
        run: () => {
          close();
          setContactOpen(true);
        },
      },
      {
        id: "act-copy",
        group: lang === "bn" ? "দ্রুত কাজ" : "Quick Actions",
        label: copied
          ? lang === "bn"
            ? "ইমেইল কপি হয়েছে!"
            : "Email copied!"
          : lang === "bn"
          ? `ইমেইল কপি করুন (${data.settings.email})`
          : `Copy email (${data.settings.email})`,
        icon: copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />,
        run: () => {
          navigator.clipboard?.writeText(data.settings.email).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-lang",
        group: lang === "bn" ? "দ্রুত কাজ" : "Quick Actions",
        label:
          lang === "bn" ? "Switch to English" : "বাংলা ভাষায় পরিবর্তন করুন",
        icon: <Languages className="w-4 h-4" />,
        run: () => {
          setLang(lang === "bn" ? "en" : "bn");
          close();
        },
      },
    ];

    const themes: CommandAction[] = THEME_OPTIONS.map((theme) => ({
      id: `theme-${theme.id}`,
      group: lang === "bn" ? "কালার থিম" : "Color Theme",
      label: lang === "bn" ? theme.nameBn : theme.name,
      hint: data.settings.theme === theme.id ? "Active" : undefined,
      icon: (
        <span
          className="w-3.5 h-3.5 rounded-full border border-white/25 inline-block"
          style={{ backgroundColor: theme.accent }}
        />
      ),
      run: () => {
        setTheme(theme.id);
        close();
      },
    }));

    return [...nav, ...quick, ...themes];
  }, [
    copied,
    data.settings.email,
    data.settings.theme,
    lang,
    router,
    setCommandOpen,
    setContactOpen,
    setLang,
    setTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandAction[]>();
    filtered.forEach((item) => {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  if (!commandOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-[560px] overflow-hidden shadow-2xl"
        style={{
          backgroundColor: "var(--theme-surface)",
          border: "1px solid var(--theme-line)",
          color: "var(--theme-ink)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: "var(--theme-line-subtle)" }}
        >
          <Search
            className="w-4 h-4 shrink-0"
            style={{ color: "var(--theme-accent)" }}
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "পেজ, থিম বা কাজ খুঁজুন..."
                : "Jump to page, switch theme, or run an action..."
            }
            className="flex-1 bg-transparent text-[14px] focus:outline-none placeholder:opacity-50"
            style={{ color: "var(--theme-ink)" }}
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close command palette"
            className="p-1 opacity-60 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {groups.length === 0 ? (
            <div
              className="py-10 text-center text-[14px]"
              style={{ color: "var(--theme-muted)" }}
            >
              {lang === "bn" ? "কিছু পাওয়া যায়নি" : "No matching commands"}
            </div>
          ) : (
            groups.map(([groupName, items]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <div
                  className="px-3 py-1.5 text-[11px] font-mono"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {groupName}
                </div>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left text-[14px] transition-colors cursor-pointer hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className="shrink-0"
                        style={{ color: "var(--theme-accent)" }}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span
                        className="font-mono text-[11px] shrink-0"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {item.hint}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div
          className="flex items-center justify-between px-4 py-2.5 border-t text-[11px] font-mono"
          style={{
            borderColor: "var(--theme-line-subtle)",
            color: "var(--theme-muted)",
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            {THEME_OPTIONS.find((th) => th.id === data.settings.theme)?.name}
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
