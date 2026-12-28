import type { Project } from "./data/projects";
import type { TechCategory } from "./data/tech-stack";
import type { Certificate } from "./data/certificates";
import type { Expertise } from "./data/expertise";

export type ThemeId = "emerald-gold" | "cobalt" | "rose-noir";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  nameBn: string;
  canvas: string;
  accent: string;
  surface: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "emerald-gold",
    name: "Emerald & Gold",
    nameBn: "এমেরাল্ড ও গোল্ড",
    canvas: "#071110",
    accent: "#DFB670",
    surface: "#0C1B19",
  },
  {
    id: "cobalt",
    name: "Midnight Cobalt",
    nameBn: "মিডনাইট কোবাল্ট",
    canvas: "#060B17",
    accent: "#60A5FA",
    surface: "#0B1324",
  },
  {
    id: "rose-noir",
    name: "Rose Noir",
    nameBn: "রোজ নয়ার",
    canvas: "#100B0C",
    accent: "#E5989B",
    surface: "#181113",
  },
];

export interface InquiryMessage {
  id: string;
  name: string;
  email: string;
  topic: "Project" | "Freelance" | "Full-time" | "Collaboration";
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SiteSettings {
  theme: ThemeId;
  email: string;
  locationEn: string;
  locationBn: string;
  availabilityEn: string;
  availabilityBn: string;
  availableForWork: boolean;
  githubUrl: string;
  linkedinUrl: string;
}

export interface PortfolioSnapshot {
  projects: Project[];
  techStack: TechCategory[];
  certificates: Certificate[];
  expertise: Expertise[];
  messages: InquiryMessage[];
  settings: SiteSettings;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  theme: "emerald-gold",
  email: "hi@prappo.com",
  locationEn: "Dhaka, Bangladesh",
  locationBn: "ঢাকা, বাংলাদেশ",
  availabilityEn: "Open for select freelance & full-time roles",
  availabilityBn: "নির্বাচিত ফ্রিল্যান্স ও ফুল-টাইম কাজের জন্য উন্মুক্ত",
  availableForWork: true,
  githubUrl: "https://github.com/PrapooRozario",
  linkedinUrl: "https://linkedin.com/in/prappo-rozario",
};

export const EMPTY_PORTFOLIO_SNAPSHOT: PortfolioSnapshot = {
  projects: [],
  techStack: [],
  certificates: [],
  expertise: [],
  messages: [],
  settings: DEFAULT_SETTINGS,
};
