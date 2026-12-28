export type Lang = "en" | "bn";

export interface LocalizedProjectText {
  title: string;
  category: string;
  description: string;
  role: string;
  outcome: string;
}

export const CATEGORY_BN: Record<string, string> = {
  All: "সবগুলো",
  "Full-Stack": "ফুল-স্ট্যাক",
  "Web App": "ওয়েব অ্যাপ",
  "Design System": "ডিজাইন সিস্টেম",
  "Creative Web": "ক্রিয়েটিভ ওয়েব",
};

export const PROJECT_TRANSLATIONS_BN: Record<string, LocalizedProjectText> = {
  "kinetik-commerce": {
    title: "আর্কিটেক্ট কমার্স",
    category: "ফুল-স্ট্যাক",
    description:
      "দ্রুতগতির এডিটোরিয়াল শপিংয়ের জন্য নির্মিত হেডলেস ই-কমার্স স্টোরফ্রন্ট। Next.js App Router, স্ট্রিমিং সার্ভার কম্পোনেন্ট, Stripe চেকআউট ও সহজ CMS দিয়ে তৈরি।",
    role: "লিড ফুল-স্ট্যাক ইঞ্জিনিয়ার",
    outcome: "ক্যাটালগ পেজে ৩৮০ms মিডিয়ান LCP এবং লঞ্চের পর চেকআউট সম্পন্ন হওয়ার হার +৩৪% বৃদ্ধি।",
  },
  "dhaka-transit": {
    title: "মেট্রো পালস ঢাকা",
    category: "ওয়েব অ্যাপ",
    description:
      "ঢাকার মেট্রো রুট, ভাড়ার তালিকা এবং স্টেশন-টু-স্টেশন সময় দেখানোর জন্য রিয়েল-টাইম রুট এক্সপ্লোরার ও যাত্রী সহায়ক ওয়েব অ্যাপ।",
    role: "প্রোডাক্ট ডিজাইন ও ইঞ্জিনিয়ারিং",
    outcome: "অফলাইন ক্যাশিংসহ ১৪০+ স্টেশন সংযোগ তাৎক্ষণিকভাবে তুলনা করার সুবিধা।",
  },
  "folio-engine": {
    title: "মনোগ্রাফ গ্রিড সিস্টেম",
    category: "ডিজাইন সিস্টেম",
    description:
      "ক্রিয়েটিভ স্টুডিওদের জন্য তৈরি সুইস-গ্রিড React কম্পোনেন্ট লাইব্রেরি ও টাইপোগ্রাফিক টোকেন আর্কিটেকচার, যা ওয়েবসাইট নির্মাণের গতি দ্বিগুণ করে।",
    role: "সিস্টেমস আর্কিটেক্ট",
    outcome: "৪২টি অ্যাক্সেসিবল প্রিমিটিভ কম্পোনেন্ট, যা ল্যান্ডিং পেজ তৈরির সময় অর্ধেকে নামিয়ে এনেছে।",
  },
  "pulse-analytics": {
    title: "ভেক্টর টেলিমেট্রি",
    category: "ফুল-স্ট্যাক",
    description:
      "রিয়েল-টাইম ইভেন্ট ট্র্যাকিং, ফানেল বিশ্লেষণ ও পরিচ্ছন্ন রিপোর্টিংসহ প্রাইভেসি-ফার্স্ট হালকা প্রোডাক্ট অ্যানালিটিক্স প্ল্যাটফর্ম।",
    role: "ফুল-স্ট্যাক ডেভেলপার",
    outcome: "প্রতি মাসে ২.৪M+ ইভেন্ট ৯০ms-এর নিচে প্রসেস করতে সক্ষম।",
  },
  "aura-audio": {
    title: "ডায়াল ওয়ান স্টুডিও",
    category: "ক্রিয়েটিভ ওয়েব",
    description:
      "একটি স্টুডিও অডিও কন্ট্রোলারের জন্য ইন্টারঅ্যাকটিভ প্রোডাক্ট লঞ্চ সাইট — Web Audio সিনথেসিস প্রিভিউ এবং স্মুথ স্ক্রল অ্যানিমেশনের সমন্বয়ে।",
    role: "ক্রিয়েটিভ ডেভেলপার",
    outcome: "মোবাইলে ৬০fps স্মুথ স্ক্রল অভিজ্ঞতাসহ ডেভেলপার শোকেসে ফিচার্ড।",
  },
  "nomad-notes": {
    title: "ড্রাফটলাইন ওয়ার্কস্পেস",
    category: "ওয়েব অ্যাপ",
    description:
      "দ্রুত কীবোর্ড কমান্ড নেভিগেশন, লাইভ স্প্লিট প্রিভিউ এবং ক্লাউড সিঙ্কসহ ঝামেলামুক্ত মার্কডাউন নোট ও টেকনিক্যাল লেখার ওয়ার্কস্পেস।",
    role: "সোলো ক্রিয়েটর",
    outcome: "তাৎক্ষণিক লোকাল-ফার্স্ট টাইপিং অভিজ্ঞতা ও সহজ পাবলিশিং ওয়ার্কফ্লো।",
  },
};

export const TECH_TRANSLATIONS_BN: Record<string, { title: string; summary: string }> = {
  frontend: {
    title: "ফ্রন্টএন্ড ও মোশন",
    summary: "দ্রুত, অ্যাক্সেসিবল এবং দৃষ্টিনন্দন ইউজার ইন্টারফেস ও ইন্টারঅ্যাকশন।",
  },
  backend: {
    title: "ব্যাকএন্ড ও API",
    summary: "বাস্তব ট্রাফিকে নির্ভুলভাবে কাজ করার মতো স্কেলেবল সার্ভার আর্কিটেকচার।",
  },
  data: {
    title: "ডাটাবেস ও স্টোরেজ",
    summary: "সুগঠিত স্কিমা, দ্রুত কোয়েরি পাইপলাইন এবং নির্ভরযোগ্য ক্যাশিং।",
  },
  workflow: {
    title: "ডিজাইন ও ডেলিভারি",
    summary: "ধারণা থেকে ডিপ্লয়মেন্ট পর্যন্ত প্রোডাক্ট চিন্তা ও পরিচ্ছন্ন ইঞ্জিনিয়ারিং।",
  },
};

export const EXPERTISE_BN: Record<string, string> = {
  "exp-1": "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন",
  "exp-2": "ডিজাইন সিস্টেম ও কম্পোনেন্ট লাইব্রেরি",
  "exp-3": "ইন্টারঅ্যাকটিভ এডিটোরিয়াল ওয়েবসাইট",
  "exp-4": "RESTful API ও ডাটাবেস আর্কিটেকচার",
  "exp-5": "পারফরম্যান্স ও কোর ওয়েব ভাইটালস",
};

export const CERT_TRANSLATIONS_BN: Record<string, { title: string; issuer: string }> = {
  "cert-1": {
    title: "কমপ্লিট ওয়েব ডেভেলপমেন্ট স্পেশালাইজেশন",
    issuer: "প্রোগ্রামিং হিরো",
  },
  "cert-2": {
    title: "ফুল-স্ট্যাক ওপেন: আধুনিক ওয়েব অ্যাপ্লিকেশন",
    issuer: "ইউনিভার্সিটি অফ হেলসিঙ্কি",
  },
  "cert-3": {
    title: "জাভাস্ক্রিপ্ট অ্যালগরিদম ও ডেটা স্ট্রাকচার",
    issuer: "ফ্রিকোডক্যাম্প",
  },
  "cert-4": {
    title: "MongoDB Node.js ডেভেলপার পাথ",
    issuer: "MongoDB ইউনিভার্সিটি",
  },
};

export const UI_COPY = {
  en: {
    brand: "Prappo Rozario",
    nav: {
      work: "Work",
      about: "About",
      contact: "Contact",
    },
    ctaNav: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    hero: {
      metaName: "Prappo Rozario",
      metaLocation: "Dhaka, Bangladesh",
      titleBefore: "Engineering digital",
      titleAccent: "craft",
      titleAfter: "with speed & precision.",
      lead: "MERN & Next.js full-stack developer building sharp interfaces, scalable APIs, and memorable web products.",
      primaryCta: "Explore work",
      secondaryCta: "About me",
      portraitAlt: "Illustrated monochrome portrait of Prappo Rozario coding on a laptop",
      portraitCaption: "Full-Stack Developer",
    },
    work: {
      heading: "Selected",
      headingAccent: "work",
      archiveHeading: "All",
      subheading:
        "Full-stack applications, design systems, and interactive web builds. Click any project for details.",
      archiveSubheading:
        "Every featured build across engineering, product design, and creative frontend work.",
      allFilter: "All",
      empty: "No projects found in this category.",
      viewCaseStudy: "View details",
      showing: "Showing",
      curatedBuilds: "projects",
      archiveLink: "View all work",
      backToOverview: "Back to home",
      role: "Role",
      discipline: "Discipline",
      year: "Year",
      stack: "Stack",
      outcome: "Outcome",
      visitProject: "Visit project",
      viewSource: "View source",
      prevProject: "Previous project",
      nextProject: "Next project",
      closeCaseStudy: "Close case study",
    },
    stack: {
      heading: "Stack &",
      headingAccent: "skills",
      subheading:
        "Core technologies I use to design, build, and ship production web software.",
    },
    about: {
      eyebrow: "Biography",
      introBefore: "Full-stack engineer crafting sharp interfaces ",
      introAmp: "&",
      introAfter: " resilient web software.",
      bio: "I build modern web products across the full stack — combining responsive React & Next.js frontends with clean Node.js APIs, MongoDB schemas, and dependable deployments.",
      workTogether: "Work together",
      viewWork: "Selected work",
      portraitCaption: "Engineer",
      philosophyTitle: "Philosophy",
      philosophyQuote:
        "Good software feels inevitable — fast enough to vanish, structured enough to last, and expressive enough to be remembered.",
      locationTitle: "Location",
      locationLabel: "Dhaka, Bangladesh",
      availability: "Open for select freelance & full-time roles",
      expertiseTitle: "Expertise",
      credentialsHeading: "Verified",
      credentialsAccent: "learning",
    },
    footer: {
      eyebrow: "Have a project or role in mind?",
      titleBefore: "Let's build something",
      titleAccent: "remarkable",
      titleAfter: "together.",
      startChat: "Start a conversation",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      navigation: "Navigation",
      connect: "Connect",
      rights: "All rights reserved.",
      backToTop: "Back to top",
      socialLabels: {
        GitHub: "GitHub",
        LinkedIn: "LinkedIn",
        Email: "Email",
      } as Record<string, string>,
    },
    notFound: {
      eyebrow: "Error 404",
      body: "The page you're looking for has moved or doesn't exist.",
      cta: "Return home",
    },
  },
  bn: {
    brand: "প্রাপ্পো রোজারিও",
    nav: {
      work: "কাজ",
      about: "আমার সম্পর্কে",
      contact: "যোগাযোগ",
    },
    ctaNav: "যোগাযোগ করুন",
    openMenu: "মেনু খুলুন",
    closeMenu: "মেনু বন্ধ করুন",
    hero: {
      metaName: "প্রাপ্পো রোজারিও",
      metaLocation: "ঢাকা, বাংলাদেশ",
      titleBefore: "গতি ও নিখুঁততায় তৈরি আধুনিক ডিজিটাল",
      titleAccent: "সফটওয়্যার",
      titleAfter: "",
      lead: "MERN ও Next.js ফুল-স্ট্যাক ডেভেলপার — আমি তৈরি করি পরিচ্ছন্ন ইন্টারফেস, স্কেলেবল API এবং স্মরণীয় ওয়েব প্রোডাক্ট।",
      primaryCta: "কাজ দেখুন",
      secondaryCta: "আমার সম্পর্কে",
      portraitAlt: "ল্যাপটপে কোডিংরত প্রাপ্পো রোজারিওর মনোক্রোম ইলাস্ট্রেশন পোর্ট্রেট",
      portraitCaption: "ফুল-স্ট্যাক ডেভেলপার",
    },
    work: {
      heading: "নির্বাচিত",
      headingAccent: "কাজ",
      archiveHeading: "সকল",
      subheading:
        "ফুল-স্ট্যাক অ্যাপ্লিকেশন, ডিজাইন সিস্টেম ও ইন্টারঅ্যাকটিভ ওয়েব প্রজেক্ট। বিস্তারিত দেখতে ক্লিক করুন।",
      archiveSubheading:
        "ইঞ্জিনিয়ারিং, প্রোডাক্ট ডিজাইন ও ক্রিয়েটিভ ফ্রন্টএন্ডের সব নির্বাচিত কাজ একসাথে।",
      allFilter: "সবগুলো",
      empty: "এই ক্যাটাগরিতে কোনো প্রজেক্ট পাওয়া যায়নি।",
      viewCaseStudy: "বিস্তারিত দেখুন",
      showing: "প্রদর্শিত",
      curatedBuilds: "টি প্রজেক্ট",
      archiveLink: "সব কাজ দেখুন",
      backToOverview: "হোমে ফিরে যান",
      role: "ভূমিকা",
      discipline: "বিভাগ",
      year: "সাল",
      stack: "টেক স্ট্যাক",
      outcome: "ফলাফল",
      visitProject: "প্রজেক্ট দেখুন",
      viewSource: "সোর্স কোড",
      prevProject: "আগের প্রজেক্ট",
      nextProject: "পরের প্রজেক্ট",
      closeCaseStudy: "বন্ধ করুন",
    },
    stack: {
      heading: "দক্ষতা ও",
      headingAccent: "টেকনোলজি",
      subheading:
        "প্রোডাকশন ওয়েব সফটওয়্যার ডিজাইন, তৈরি এবং ডিপ্লয় করতে যেসব প্রযুক্তি আমি ব্যবহার করি।",
    },
    about: {
      eyebrow: "পরিচিতি",
      introBefore: "পরিচ্ছন্ন ইন্টারফেস ",
      introAmp: "ও",
      introAfter: " শক্তিশালী ওয়েব সফটওয়্যার নির্মাতা।",
      bio: "আমি সম্পূর্ণ স্ট্যাক জুড়ে আধুনিক ওয়েব প্রোডাক্ট তৈরি করি — রেসপন্সিভ React ও Next.js ফ্রন্টএন্ড থেকে শুরু করে নিরাপদ Node.js API, MongoDB ডাটাবেস এবং নির্ভরযোগ্য ডিপ্লয়মেন্ট পর্যন্ত।",
      workTogether: "একসাথে কাজ করুন",
      viewWork: "নির্বাচিত কাজ",
      portraitCaption: "ইঞ্জিনিয়ার",
      philosophyTitle: "দর্শন",
      philosophyQuote:
        "ভালো সফটওয়্যার ব্যবহারকারীর কাছে সহজাত মনে হয় — দ্রুত, দীর্ঘস্থায়ী এবং মনে রাখার মতো।",
      locationTitle: "অবস্থান",
      locationLabel: "ঢাকা, বাংলাদেশ",
      availability: "নির্বাচিত ফ্রিল্যান্স ও ফুল-টাইম কাজের জন্য উন্মুক্ত",
      expertiseTitle: "বিশেষত্ব",
      credentialsHeading: "যাচাইকৃত",
      credentialsAccent: "সার্টিফিকেট",
    },
    footer: {
      eyebrow: "কোনো প্রজেক্ট বা কাজের সুযোগ আছে?",
      titleBefore: "চলুন একসাথে অসাধারণ",
      titleAccent: "কিছু",
      titleAfter: "তৈরি করি।",
      startChat: "বার্তা পাঠান",
      copyLabel: "কপি",
      copiedLabel: "কপি হয়েছে",
      navigation: "নেভিগেশন",
      connect: "যুক্ত হোন",
      rights: "সর্বস্বত্ব সংরক্ষিত।",
      backToTop: "উপরে ফিরে যান",
      socialLabels: {
        GitHub: "গিটহাব",
        LinkedIn: "লিঙ্কডইন",
        Email: "ইমেইল",
      } as Record<string, string>,
    },
    notFound: {
      eyebrow: "এরর ৪০৪",
      body: "আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে বা অস্তিত্ব নেই।",
      cta: "হোমে ফিরে যান",
    },
  },
} as const;

export function toBengaliDigits(value: string | number): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}
