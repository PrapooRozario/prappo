import { Suspense } from "react";
import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import WorkGrid from "@/components/sections/WorkGrid";
import TechStack from "@/components/sections/TechStack";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  buildPageMetadata,
} from "@/lib/seo";

const homeMeta = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export const metadata: Metadata = {
  ...homeMeta,
  title: { absolute: DEFAULT_TITLE },
};

async function getDisplayYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

function WorkGridFallback() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div
        className="md:col-span-2 aspect-[16/9] border animate-pulse"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line-subtle)",
        }}
      />
      <div
        className="aspect-[4/3] border animate-pulse"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line-subtle)",
        }}
      />
      <div
        className="aspect-[4/3] border animate-pulse"
        style={{
          backgroundColor: "var(--theme-surface)",
          borderColor: "var(--theme-line-subtle)",
        }}
      />
    </div>
  );
}

function TechStackFallback() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-20 border animate-pulse"
          style={{
            backgroundColor: "var(--theme-surface)",
            borderColor: "var(--theme-line-subtle)",
          }}
        />
      ))}
    </div>
  );
}

export default async function Home() {
  const year = await getDisplayYear();

  return (
    <div
      id="top"
      className="w-full"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <Hero year={year} />
      <Suspense fallback={<WorkGridFallback />}>
        <WorkGrid />
      </Suspense>
      <Suspense fallback={<TechStackFallback />}>
        <TechStack />
      </Suspense>
    </div>
  );
}
