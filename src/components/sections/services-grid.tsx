import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

// 3D service illustrations, 512px. The originals (service-avatars.zip) had a
// near-white background; these copies have it cut out to true transparency.
import customSoftware from "@/assets/services/custom-software.png";
import webDevelopment from "@/assets/services/web-development.png";
import mobileApps from "@/assets/services/mobile-apps.png";
import uiUxDesign from "@/assets/services/ui-ux-design.png";
import digitalMarketing from "@/assets/services/digital-marketing.png";
import aiAutomation from "@/assets/services/ai-automation.png";

type Card = {
  slug: string;
  title: string;
  text: string;
  /** Shorter line for the services section on the Products page. */
  short: string;
  image: StaticImageData;
  /** Soft colour glow behind the artwork. */
  tint: string;
};

/**
 * Six featured services for the home page. Card copy is written in plain
 * words for a first-time visitor; every card opens the
 * short services section on the Products page.
 */
export const serviceCards: Card[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software",
    text: "Software made for the way your business works, not a one-size-fits-all template.",
    short: "Made for the way you work.",
    image: customSoftware,
    tint: "rgba(47,107,255,0.16)",
  },
  {
    slug: "web-application-development",
    title: "Web Development",
    text: "Fast, secure websites and web apps that work well on every device.",
    short: "Fast, secure websites and web apps.",
    image: webDevelopment,
    tint: "rgba(14,165,196,0.16)",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Apps",
    text: "Android and iOS apps that your customers and staff enjoy using every day.",
    short: "Android and iOS apps.",
    image: mobileApps,
    tint: "rgba(124,63,228,0.16)",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    text: "Clean, simple screens designed so people know what to do without training.",
    short: "Clean screens that need no training.",
    image: uiUxDesign,
    tint: "rgba(236,72,153,0.12)",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    text: "SEO, Google and Meta ads and social media that bring you leads, not just likes.",
    short: "SEO, ads and social that bring leads.",
    image: digitalMarketing,
    tint: "rgba(245,158,11,0.14)",
  },
  {
    slug: "ai-and-automation-solutions",
    title: "AI & Automation",
    text: "Let software handle repetitive work like data entry, reports and customer replies.",
    short: "Let software do the repeat work.",
    image: aiAutomation,
    tint: "rgba(16,185,129,0.14)",
  },
];

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ff_100%)] section-y"
    >
      <div className="container-page relative">
        <SectionHeading
          id="services-heading"
          eyebrow="Our services"
          title="Services that help your business grow"
          highlight={["grow"]}
          description="Need something beyond our products? The same team builds custom software, websites and apps, and helps you find customers online."
        />

        <Stagger
          // Row gap must clear the art rising 96px above each card (+12px float)
          // and the arrow button hanging ~30px below the card above it.
          className="mt-28 grid gap-x-6 gap-y-44 sm:grid-cols-2 lg:mt-32 lg:grid-cols-3 lg:gap-x-8"
          stagger={0.07}
        >
          {serviceCards.map((card, i) => (
            <StaggerItem key={card.slug} className="h-full">
              <ServiceCard card={card} index={i} />
            </StaggerItem>
          ))}
        </Stagger>

      </div>
    </section>
  );
}

function ServiceCard({ card, index }: { card: Card; index: number }) {
  return (
    <Link
      href="/products#services"
      className="group relative flex h-full flex-col items-center rounded-3xl border border-paper-ink/8 bg-white px-6 pt-28 pb-14 text-center shadow-[0_18px_44px_-26px_rgba(16,24,64,0.35)] transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1.5 hover:border-brand-blue/25 hover:shadow-[0_28px_60px_-28px_rgba(47,107,255,0.45)]"
    >
      {/* Artwork, rising out of the top edge */}
      <div aria-hidden="true" className="absolute -top-24 left-1/2 size-48 -translate-x-1/2">
        <div
          className="absolute inset-4 rounded-full blur-xl transition-transform duration-500 group-hover:scale-110"
          style={{ background: `radial-gradient(circle, ${card.tint} 0%, transparent 70%)` }}
        />
        <div className="animate-float-slow" style={{ animationDelay: `${-index * 1.4}s` }}>
          <Image
            src={card.image}
            alt=""
            sizes="192px"
            className="relative size-48 drop-shadow-[0_12px_16px_rgba(16,24,64,0.12)] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105"
          />
        </div>
      </div>

      <h3 className="text-xl font-bold text-foreground">{card.title}</h3>
      <p className="mt-3 max-w-xs flex-1 text-[0.95rem] leading-relaxed text-muted">{card.text}</p>

      {/* Arrow button, sitting on the bottom edge */}
      <span
        className={cn(
          "absolute -bottom-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full text-white ring-[6px] ring-white",
          "bg-[linear-gradient(140deg,var(--color-brand-blue),var(--color-brand-violet))] shadow-[0_10px_24px_-8px_rgba(47,107,255,0.7)]",
          "transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:scale-110",
        )}
      >
        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        <span className="sr-only">Learn more about {card.title}</span>
      </span>
    </Link>
  );
}
