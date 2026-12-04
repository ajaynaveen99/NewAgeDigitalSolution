import {
  Banknote,
  Building,
  GraduationCap,
  HeartPulse,
  HandCoins,
  Hotel,
  Factory,
  Rocket,
  ShoppingBag,
  Truck,
} from "lucide-react";
import type { Industry } from "@/types";

/** Industry verticals the company serves. Shown on the home page. */
export const industries: Industry[] = [
  {
    slug: "banking-and-financial-services",
    name: "Banking and Financial Services",
    summary:
      "Safe, reliable systems for banks and co-operative societies, with every transaction tracked.",
    icon: Banknote,
    products: ["co-operative-banking-software", "gold-loan-management"],
  },
  {
    slug: "microfinance-and-nbfc",
    name: "Microfinance and NBFC",
    summary:
      "Lending and collection tools that work in the field, even without internet.",
    icon: HandCoins,
    products: ["digital-lending-platform", "field-collection-app"],
  },
  {
    slug: "education",
    name: "Education",
    summary:
      "Admissions, fees, classes and results in one place for schools and colleges.",
    icon: GraduationCap,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "Patient records, appointments and billing that keep doctors focused on patients.",
    icon: HeartPulse,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "retail-and-e-commerce",
    name: "Retail and E-commerce",
    summary:
      "Online stores and billing that keep stock and sales correct across every channel.",
    icon: ShoppingBag,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "logistics-and-transportation",
    name: "Logistics and Transportation",
    summary:
      "Track vehicles, deliveries and warehouses live, all in one place.",
    icon: Truck,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary:
      "Plan production, check quality and manage stock from the shop floor up.",
    icon: Factory,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary:
      "Manage properties, leads and sales from first enquiry to handover.",
    icon: Building,
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary:
      "Bookings, rooms and guest services that bring more direct bookings.",
    icon: Hotel,
    products: ["employee-productivity-suite"],
  },
  {
    slug: "startups-and-saas-companies",
    name: "Startups and SaaS Companies",
    summary:
      "Launch your product fast, built to grow with you.",
    icon: Rocket,
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
