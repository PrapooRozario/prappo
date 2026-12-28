import type { Metadata } from "next";

export const SITE_URL = (
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://prapporozario.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Prappo Rozario";
export const SITE_ALTERNATE_NAME = "প্রাপ্পো রোজারিও";
export const DEFAULT_TITLE = "Prappo Rozario — Full-Stack Developer & Creative Engineer";
export const DEFAULT_DESCRIPTION =
  "Prappo Rozario is a MERN and Next.js full-stack developer in Dhaka, Bangladesh building fast web apps, design systems, and scalable APIs. View selected work or get in touch.";
export const OG_IMAGE_PATH = "/images/project-kinetik.jpg";

export const FAQ_ITEMS = [
  {
    id: "who",
    qEn: "Who is Prappo Rozario?",
    aEn: "Prappo Rozario is a full-stack web developer based in Dhaka, Bangladesh specializing in the MERN stack, Next.js, TypeScript, and modern interface engineering.",
    qBn: "প্রাপ্পো রোজারিও কে?",
    aBn: "প্রাপ্পো রোজারিও ঢাকার একজন ফুল-স্ট্যাক ওয়েব ডেভেলপার, যিনি MERN স্ট্যাক, Next.js, TypeScript এবং আধুনিক ইউজার ইন্টারফেস তৈরিতে দক্ষ।",
  },
  {
    id: "stack",
    qEn: "What technologies does Prappo Rozario work with?",
    aEn: "He builds production applications using React 19, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Supabase, Tailwind CSS, and GSAP motion choreography.",
    qBn: "প্রাপ্পো রোজারিও কোন টেকনোলজি নিয়ে কাজ করেন?",
    aBn: "তিনি React 19, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Supabase, Tailwind CSS এবং GSAP দিয়ে প্রোডাকশন ওয়েব অ্যাপ তৈরি করেন।",
  },
  {
    id: "availability",
    qEn: "Is Prappo Rozario available for freelance or remote work?",
    aEn: "Yes. Based in Dhaka (GMT+6), he is open to select freelance projects, product collaborations, and remote full-time engineering roles worldwide.",
    qBn: "প্রাপ্পো রোজারিও কি ফ্রিল্যান্স বা রিমোট কাজের জন্য উন্মুক্ত?",
    aBn: "হ্যাঁ। ঢাকায় (GMT+6) অবস্থান করে তিনি বিশ্বব্যাপী নির্বাচিত ফ্রিল্যান্স প্রজেক্ট, কোলাবোরেশন এবং রিমোট ফুল-টাইম ইঞ্জিনিয়ারিং কাজের জন্য উন্মুক্ত।",
  },
  {
    id: "contact",
    qEn: "How can I hire or contact Prappo Rozario?",
    aEn: "You can send a project inquiry directly through the site's Contact drawer or email him at hi@prappo.com with your goals, scope, and timeline.",
    qBn: "প্রাপ্পো রোজারিওর সাথে কীভাবে যোগাযোগ করা যাবে?",
    aBn: "ওয়েবসাইটের কন্টাক্ট ড্রয়ার ব্যবহার করে অথবা সরাসরি hi@prappo.com ইমেইলে আপনার প্রজেক্টের বিবরণ ও সময়সীমা পাঠাতে পারেন।",
  },
  {
    id: "languages",
    qEn: "Does Prappo build bilingual English and Bangla web applications?",
    aEn: "Yes. He designs and engineers responsive bilingual web experiences in both English and Bengali (বাংলা) with proper typography, localization, and SEO metadata.",
    qBn: "প্রাপ্পো কি ইংরেজি ও বাংলা দ্বিভাষিক ওয়েবসাইট তৈরি করেন?",
    aBn: "হ্যাঁ। তিনি সঠিক বাংলা টাইপোগ্রাফি, লোকালাইজেশন ও SEO মেটাডেটাসহ ইংরেজি ও বাংলা দ্বিভাষিক ওয়েব অভিজ্ঞতা তৈরি করেন।",
  },
] as const;

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      alternateLocale: ["bn_BD"],
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1200,
          height: 675,
          alt: `${SITE_NAME} — Portfolio Showcase`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  };
}
