import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <div
        className="max-w-xl w-full border p-10 md:p-16 text-center space-y-6"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line)",
        }}
      >
        <p
          className="font-mono text-[12px] tabular-nums"
          style={{ color: "var(--theme-accent)" }}
        >
          Error 404
        </p>
        <h1 className="font-sans text-[clamp(4rem,10vw,7rem)] leading-none tracking-[-0.05em] tabular-nums">
          404
        </h1>
        <p
          className="text-[16px] leading-[1.6]"
          style={{ color: "var(--theme-muted)" }}
        >
          The page you&apos;re looking for has moved or doesn&apos;t exist.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 font-medium text-[14px] theme-accent-bg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
