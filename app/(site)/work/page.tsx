import { Suspense } from "react";
import { getProjects } from "@/lib/data/projects";
import WorkShowcase from "@/components/sections/WorkShowcase";
import { WorkBackLink } from "@/components/sections/WorkBackLink";
import { WorkStructuredData } from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Work Archive",
  description:
    "Explore selected full-stack applications, design systems, and creative web projects built with Next.js, React, and Node.js by Prappo Rozario.",
  path: "/work",
});

async function ArchiveLoader() {
  const projects = await getProjects();
  return (
    <>
      <WorkStructuredData projects={projects} />
      <WorkShowcase projects={projects} showArchiveLink={false} isArchive />
    </>
  );
}

export default function WorkPage() {
  return (
    <div
      id="top"
      className="pt-28 md:pt-36 min-h-screen"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <WorkBackLink />
      </div>

      <Suspense
        fallback={
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              className="md:col-span-2 aspect-[16/9] border animate-pulse"
              style={{
                backgroundColor: "var(--theme-surface)",
                borderColor: "var(--theme-line-subtle)",
              }}
            />
          </div>
        }
      >
        <ArchiveLoader />
      </Suspense>
    </div>
  );
}
