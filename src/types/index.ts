import type { LucideIcon } from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  icon: LucideIcon;
  /** Slugs of our own products that suit this industry (see data/products.ts). */
  products?: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  /** Initials shown in the avatar placeholder. */
  initials: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

export interface TechCategory {
  name: string;
  icon: LucideIcon;
  items: string[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

/** Tone used to colour a value in the generated product preview. */
export type PreviewTone = "default" | "good" | "warn" | "accent";

export interface ProductPreviewStat {
  label: string;
  value: string;
  tone?: PreviewTone;
}

export interface ProductPreviewRow {
  label: string;
  /** Secondary line under the label, e.g. an account number. */
  detail?: string;
  value: string;
  tone?: PreviewTone;
}

export interface ProductModule {
  title: string;
  description: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

/**
 * A software product the company owns and sells (as opposed to a client
 * project in `Project`). Drives the home showcase, /products and each
 * /products/[slug] page.
 */
export interface Product {
  slug: string;
  name: string;
  /** Two-word name for tabs, menus and chips, e.g. "Digital Lending". */
  shortName: string;
  /** Short category label shown as a badge, e.g. "Lending and NBFC". */
  category: string;
  /** One-line pitch used on cards. */
  tagline: string;
  /** Two or three sentences for the listing page. */
  summary: string;
  /** Full prose for the detail page hero. */
  description: string;
  icon: LucideIcon;
  platforms: string[];
  /** Types of organisation the product is built for. */
  audience: string[];
  /** Short feature bullets shown on cards. */
  highlights: string[];
  /** Functional modules shown on the detail page. */
  modules: ProductModule[];
  /** Deployment and support options. */
  deployment: string[];
  /** Other products or systems it connects to. */
  integrations: string[];
  technologies: string[];
  faqs: ProductFaq[];
  /** Two-tone gradient classes used behind the generated preview. */
  accent: string;
  /**
   * Optional demo video in /public. When set, the detail and listing pages
   * show it in place of the generated preview.
   */
  video?: {
    src: string;
    poster: string;
    /** Short caption, e.g. "Employee Productivity Suite walkthrough". */
    title: string;
  };
  /** Data for the generated "product screen" visual. */
  preview: {
    title: string;
    status?: string;
    stats: ProductPreviewStat[];
    rows: ProductPreviewRow[];
    columns?: [string, string];
  };
  /** Shown first and at larger size on the home page. */
  featured?: boolean;
}
