import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { ServicesGrid } from "@/components/sections/services-grid";
import { HowWeWork } from "@/components/sections/how-we-work";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { CTA } from "@/components/sections/cta";

export const metadata = buildMetadata({
  title: "NBFC, Microfinance & Banking Software | New Age Digital Solutions",
  description:
    "Built on experience, driven by innovation. Two decades of financial domain expertise in ready-to-use software for NBFCs, microfinance, gold loans, co-operative banking, field collections and HR, plus custom software and digital marketing.",
  path: "/",
  keywords: ["NBFC software", "microfinance software", "loan management software", "gold loan software", "co-operative banking software", "HRMS", "Bengaluru"],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Experience />
      <ProductsShowcase />
      <ServicesGrid />
      <HowWeWork />
      <WhyChooseUs />
      <IndustriesGrid />
      <CTA
        title="See a product live, or tell us what you need built."
        description="A 30-minute call. We show you the product closest to your business, or scope the website, software or campaign you have in mind."
        highlight={["product", "live,"]}
      />
    </>
  );
}
