import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { AboutOverview } from "@/components/sections/about-overview";
import {
  AboutHero,
  AboutJourney,
  AboutMission,
  AboutTech,
  AboutValues,
} from "@/components/sections/about-sections";
import { CTA } from "@/components/sections/cta";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Two decades of NBFC, microfinance and banking expertise, turned into software. Learn how New Age Digital Solutions builds smarter, scalable, future-ready software for financial institutions and growing businesses.",
  path: "/about",
  keywords: ["about", "NBFC software company", "microfinance software", "banking software", "financial domain expertise"],
});

/**
 * About page — kept short and visual:
 * header → at a glance → journey → mission & vision → values → technologies → contact.
 */
export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]),
          ),
        }}
      />

      <AboutHero />
      <AboutOverview />
      <AboutJourney />
      <AboutMission />
      <AboutValues />
      <AboutTech />

      <CTA
        title="Let's talk about what you are building."
        description="A free 30-minute call. Tell us what you need, and we will tell you honestly how we can help."
        highlight={["building."]}
      />
    </>
  );
}
