import {
  DEFAULT_DESCRIPTION,
  FAQ_ITEMS,
  OG_IMAGE_PATH,
  SITE_ALTERNATE_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import type { Project } from "@/lib/data/projects";
import type { Certificate } from "@/lib/data/certificates";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function GlobalStructuredData({
  certificates = [],
}: {
  certificates?: Certificate[];
}) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/images/prappo.png`,
        email: "mailto:hi@prappo.com",
        jobTitle: "Full-Stack Developer & Creative Engineer",
        description: DEFAULT_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        knowsLanguage: ["en", "bn"],
        knowsAbout: [
          "Full-Stack Web Development",
          "MERN Stack",
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "Supabase",
          "Design Systems",
          "Tailwind CSS",
          "Web Performance",
          "SEO",
        ],
        sameAs: [
          "https://github.com/PrapooRozario",
          "https://linkedin.com/in/prappo-rozario",
        ],
        hasCredential: certificates.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.title,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
          dateCreated: String(cert.year),
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        description: DEFAULT_DESCRIPTION,
        inLanguage: ["en", "bn"],
        publisher: { "@id": `${SITE_URL}/#person` },
        image: `${SITE_URL}${OG_IMAGE_PATH}`,
      },
    ],
  };

  return <JsonLd data={graph} />;
}

export function WorkStructuredData({ projects }: { projects: Project[] }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        url: `${SITE_URL}/work`,
        name: `Work Archive — ${SITE_NAME}`,
        description:
          "Selected full-stack applications, design systems, and creative web builds by Prappo Rozario.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "CreativeWork",
              name: project.title,
              description: project.description ?? undefined,
              genre: project.category,
              dateCreated: String(project.year),
              image: project.image
                ? project.image.startsWith("http")
                  ? project.image
                  : `${SITE_URL}${project.image}`
                : undefined,
              url: project.url ?? `${SITE_URL}/work`,
              creator: { "@id": `${SITE_URL}/#person` },
              keywords: project.stack?.join(", "),
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/work`,
          },
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function AboutStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: `About — ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/about#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.qEn,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.aEn,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}
