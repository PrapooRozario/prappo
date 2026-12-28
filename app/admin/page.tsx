"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Lock } from "lucide-react";
import { Corner } from "@/components/ui/Corner";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/public";
import { usePortfolioStore } from "@/components/PortfolioStoreProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { refreshAll } = usePortfolioStore();
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      setError(
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment."
      );
      return;
    }

    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setLoading(false);
      setError(authError.message);
      return;
    }

    await refreshAll();
    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-12 editorial-surface relative"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-1/4 w-[480px] h-[480px] rounded-full blur-[150px]"
        style={{ backgroundColor: "var(--theme-glow)" }}
      />

      <div
        className="relative max-w-[420px] w-full p-8 md:p-10 border z-10"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line)",
        }}
      >
        <Corner className="-top-[2px] -left-[2px] theme-accent-text" />
        <Corner className="-top-[2px] -right-[2px] theme-accent-text" />
        <Corner className="-bottom-[2px] -left-[2px] theme-accent-text" />
        <Corner className="-bottom-[2px] -right-[2px] theme-accent-text" />

        <div className="flex items-center justify-between mb-8">
          <span
            className="inline-flex items-center gap-2 font-mono text-[12px]"
            style={{ color: "var(--theme-accent)" }}
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            Studio Admin
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12px] hover:opacity-80 transition-opacity"
            style={{ color: "var(--theme-muted)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Site
          </Link>
        </div>

        <h1 className="font-sans text-[32px] leading-[1.05] tracking-[-0.03em] mb-3">
          Welcome back
        </h1>
        <p
          className="text-[14px] leading-[1.6] mb-8"
          style={{ color: "var(--theme-muted)" }}
        >
          Sign in with your Supabase admin account to manage live portfolio
          projects, skills, credentials, inbox messages, and theme settings.
        </p>

        {!configured && (
          <div
            role="alert"
            className="mb-6 p-3.5 border text-[13px] leading-[1.55]"
            style={{
              borderColor: "var(--theme-line)",
              color: "var(--theme-accent)",
              backgroundColor: "var(--theme-elevated)",
            }}
          >
            Connect Supabase by setting{" "}
            <code className="font-mono text-[12px]">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="font-mono text-[12px]">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            in your environment.
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="admin-email"
              className="block text-[12px] font-mono"
              style={{ color: "var(--theme-muted)" }}
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
              style={{
                borderColor: "var(--theme-line-subtle)",
                color: "var(--theme-ink)",
              }}
              placeholder="admin@yourdomain.com"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="admin-password"
              className="block text-[12px] font-mono"
              style={{ color: "var(--theme-muted)" }}
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-transparent border text-[14px] focus:outline-none"
              style={{
                borderColor: "var(--theme-line-subtle)",
                color: "var(--theme-ink)",
              }}
              placeholder="••••••••"
            />
          </div>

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
            disabled={loading || !configured}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-[14px] font-medium theme-accent-bg transition-colors cursor-pointer disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
