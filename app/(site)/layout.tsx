import { Suspense } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ContactDrawer } from "@/components/ui/ContactDrawer";
import { GlobalStructuredData } from "@/components/seo/StructuredData";
import { getCertificates } from "@/lib/data/certificates";

async function GlobalSchemaLoader() {
  const certificates = await getCertificates();
  return <GlobalStructuredData certificates={certificates} />;
}

function NavFallback() {
  return (
    <header
      className="fixed top-0 inset-x-0 z-50 h-16 md:h-[74px] backdrop-blur-md border-b"
      style={{
        backgroundColor: "var(--theme-canvas)",
        borderColor: "var(--theme-line-subtle)",
      }}
    />
  );
}

function FooterFallback() {
  return (
    <footer
      className="h-56 border-t"
      style={{
        backgroundColor: "var(--theme-surface)",
        borderColor: "var(--theme-line-subtle)",
      }}
    />
  );
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--theme-canvas)", color: "var(--theme-ink)" }}
    >
      <Suspense fallback={null}>
        <GlobalSchemaLoader />
      </Suspense>
      <ScrollProgress />
      <Suspense fallback={<NavFallback />}>
        <Nav />
      </Suspense>
      <main className="flex-1 w-full">{children}</main>
      <Suspense fallback={<FooterFallback />}>
        <Footer />
      </Suspense>
      <CommandPalette />
      <ContactDrawer />
    </div>
  );
}
