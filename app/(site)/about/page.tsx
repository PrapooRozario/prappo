import { getCertificates } from "@/lib/data/certificates";
import { getExpertise } from "@/lib/data/expertise";
import { getSiteContent } from "@/lib/data/site-content";
import { AboutClient } from "@/components/sections/AboutClient";
import { AboutStructuredData } from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Prappo Rozario, a MERN and Next.js full-stack developer based in Dhaka, Bangladesh—skills, verified credentials, philosophy, and FAQs.",
  path: "/about",
});

export default async function AboutPage() {
  const [certificates, expertise, siteContent] = await Promise.all([
    getCertificates(),
    getExpertise(),
    getSiteContent(),
  ]);

  const contactEmail = siteContent.cta_email ?? "hi@prappo.com";

  return (
    <>
      <AboutStructuredData />
      <AboutClient
        certificates={certificates}
        expertise={expertise}
        contactEmail={contactEmail}
      />
    </>
  );
}
