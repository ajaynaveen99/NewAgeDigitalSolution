import {
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  HeartHandshake,
  Lightbulb,
  MessagesSquare,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Stat, ValueItem } from "@/types";

/**
 * Headline numbers shown with animated counters.
 * These are indicative figures — update them to your real metrics.
 */
export const stats: Stat[] = [
  { value: 120, suffix: "+", label: "Projects delivered", icon: Briefcase },
  { value: 60, suffix: "+", label: "Happy clients", icon: Users },
  { value: 10, suffix: "+", label: "Industries served", icon: Building2 },
  { value: 45, suffix: "+", label: "Years of combined experience", icon: Award },
];

/** Logo placeholders for the client trust strip. Swap for real client logos. */
export const clientLogos = [
  "Northwind Bank",
  "Vertex Health",
  "Lumen Retail",
  "Aster Logistics",
  "Meridian Learn",
  "Corvus Capital",
  "Solstice Group",
  "Ridgeline NBFC",
];

/**
 * Why Choose Us — three themed cards on the home page, each with four points.
 * Together they cover the eight reasons we give clients: business focus,
 * scalable architecture, modern stack, security, agile delivery, transparency,
 * on-time delivery and dedicated support.
 */
export type WhyCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

export const whyChooseUs: WhyCard[] = [
  {
    title: "Built around your business",
    description:
      "We start with the result you need, then choose the right tools. Not the other way round.",
    icon: Target,
    points: [
      "Your goals come first",
      "Ready to grow with you",
      "Modern, long-lasting technology",
      "Security built in from day one",
    ],
  },
  {
    title: "Clear, on-time delivery",
    description:
      "You always know what we are working on, what is done and when it will be ready.",
    icon: CalendarClock,
    points: [
      "Scope and cost agreed up front",
      "Working demo every two weeks",
      "Honest progress updates",
      "Early warning if anything changes",
    ],
  },
  {
    title: "Support that stays",
    description:
      "The team that built your software keeps looking after it, long after launch.",
    icon: HeartHandshake,
    points: [
      "A named team that knows your system",
      "Clear support agreement (SLA)",
      "Source code is yours",
      "Documentation included",
    ],
  },
];

/** Core values shown on the About page — one short line each. */
export const coreValues: ValueItem[] = [
  {
    title: "Understand first",
    description: "We learn how your business works before we build anything.",
    icon: Lightbulb,
  },
  {
    title: "Clear and honest",
    description: "Plain words, honest timelines and no surprises.",
    icon: MessagesSquare,
  },
  {
    title: "Own the outcome",
    description: "We stay responsible for your software after go-live.",
    icon: ShieldCheck,
  },
  {
    title: "Built to last",
    description: "Software that keeps working as your business grows.",
    icon: TrendingUp,
  },
];
