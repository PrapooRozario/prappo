import { getNavLinks } from "@/lib/data/nav-links";
import { getSiteContent } from "@/lib/data/site-content";
import { getSocialLinks } from "@/lib/data/social-links";
import { FooterClient } from "./FooterClient";

async function getDisplayYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const [navLinks, socialLinks, siteContent, year] = await Promise.all([
    getNavLinks(),
    getSocialLinks(),
    getSiteContent(),
    getDisplayYear(),
  ]);

  const contactEmail = siteContent.cta_email ?? "hi@prappo.com";

  return (
    <FooterClient
      navLinks={navLinks}
      socialLinks={socialLinks}
      contactEmail={contactEmail}
      year={year}
    />
  );
}
