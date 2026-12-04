import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Boxes,
  Briefcase,
  ChevronRight,
  Code2,
  Database,
  Eye,
  Layers,
  Landmark,
  Rocket,
  Server,
  Smartphone,
  Target,
  type LucideIcon,
} from "lucide-react";
import { domainYears, siteConfig } from "@/lib/site";
import { coreValues } from "@/data/company";
import { products } from "@/data/products";

import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { Aurora, GridBackdrop } from "@/components/ui/backdrop";
import { cn } from "@/lib/utils";
import aboutHero from "@/assets/about/about-hero.png";

/** Shared glossy icon tile, matching the home page style. */
function IconTile({ icon: Icon, tint, className }: { icon: LucideIcon; tint: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_22px_-10px_rgba(16,24,64,0.45)]",
        tint,
        className,
      )}
    >
      <Icon className="size-[48%]" aria-hidden="true" />
    </span>
  );
}

const tints = {
  blue: "from-[#4f8bff] to-[#2448d8]",
  violet: "from-[#a78bfa] to-[#6d28d9]",
  teal: "from-[#2dd4bf] to-[#0e9f9a]",
  amber: "from-[#fbbf24] to-[#d97706]",
  pink: "from-[#f472b6] to-[#db2777]",
  green: "from-[#34d399] to-[#059669]",
};

/* ---------------------------------- Hero ---------------------------------- */

export function AboutHero() {
  const chips = [
    { icon: Award, text: `${domainYears()}+ years in financial software` },
    { icon: Boxes, text: `${products.length} live products` },
    { icon: Briefcase, text: `Company since ${siteConfig.founded}` },
  ];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_100%)] pt-32 pb-16 lg:pt-40 lg:pb-20">
      <Aurora intensity="subtle" />
      <GridBackdrop />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        <div className="hero-rise">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs">
              <li>
                <Link href="/" className="text-subtle transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3 text-subtle" />
              </li>
              <li aria-current="page" className="font-medium text-brand-blue">
                About Us
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 text-[2.4rem] leading-[1.1] font-bold sm:text-5xl xl:text-[3.4rem]">
            Two Decades of Expertise.
            <br />
            <span className="text-gradient">Limitless Technology.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Since {siteConfig.domainSince}, our team has worked in NBFC,
            microfinance and banking. Today we turn that experience into
            smart, simple software.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <li
                key={c.text}
                className="inline-flex items-center gap-2 rounded-full border border-paper-ink/8 bg-white px-3.5 py-2 text-sm font-medium text-foreground/85 shadow-[0_6px_16px_-10px_rgba(16,24,64,0.3)]"
              >
                <c.icon className="size-4 text-brand-blue" aria-hidden="true" />
                {c.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="group">
              <Link href="/contact">
                Talk to us
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/products">See our products</Link>
            </Button>
          </div>
        </div>

        <div className="hero-rise [--d:0.15s]">
          <Image
            src={aboutHero}
            alt="New Age Digital Solutions connected to banking, NBFC lending, gold loans, field collections and HR"
            preload
            quality={95}
            sizes="(min-width: 1024px) 660px, 100vw"
            className="h-auto w-full animate-hero-float"
          />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Journey -------------------------------- */

export function AboutJourney() {
  const steps = [
    {
      year: siteConfig.domainSince,
      title: "Started in finance",
      text: "Our team begins working with NBFCs, microfinance and banks.",
      icon: Landmark,
      tint: tints.blue,
    },
    {
      year: siteConfig.founded,
      title: "New Age is founded",
      text: "We set up New Age Digital Solutions to turn that experience into software.",
      icon: Rocket,
      tint: tints.violet,
    },
    {
      year: "Today",
      title: `${products.length} live products`,
      text: "Lending, gold loan, co-op banking, collections and HRMS, used by real businesses.",
      icon: Boxes,
      tint: tints.teal,
    },
  ];

  return (
    <section aria-labelledby="journey-heading" className="relative bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          id="journey-heading"
          eyebrow="Our journey"
          title="From finance experts to software makers"
          highlight={["software", "makers"]}
        />

        <div className="relative mt-14">
          {/* Connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[16%] top-8 hidden h-0.5 bg-[linear-gradient(90deg,#4f8bff,#a78bfa,#2dd4bf)] md:block"
          />
          <Stagger className="relative grid gap-10 md:grid-cols-3 md:gap-8" stagger={0.1}>
            {steps.map((s) => (
              <StaggerItem key={s.year}>
                <div className="group flex flex-col items-center text-center">
                  <IconTile
                    icon={s.icon}
                    tint={s.tint}
                    className="size-16 ring-8 ring-white transition-transform duration-500 group-hover:-translate-y-1"
                  />
                  <p className="mt-5 font-display text-3xl font-bold text-gradient">{s.year}</p>
                  <h3 className="mt-1 text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Mission & vision ---------------------------- */

export function AboutMission() {
  const items = [
    {
      title: "Our mission",
      text: "To give financial institutions and growing businesses software they can trust, use and grow with.",
      icon: Target,
      tint: tints.blue,
      soft: "bg-[#eef3ff]",
    },
    {
      title: "Our vision",
      text: "To be the first technology partner India's NBFCs, microfinance institutions and co-operative banks call.",
      icon: Eye,
      tint: tints.violet,
      soft: "bg-[#f4efff]",
    },
  ];

  return (
    <section aria-labelledby="mission-heading" className="bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_100%)] py-16 lg:py-20">
      <div className="container-page">
        <h2 id="mission-heading" className="sr-only">
          Our mission and vision
        </h2>
        <Stagger className="grid gap-6 md:grid-cols-2" stagger={0.1}>
          {items.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <article
                className={cn(
                  "group flex h-full items-start gap-5 rounded-3xl border border-paper-ink/6 p-7 transition-transform duration-500 hover:-translate-y-1 lg:p-9",
                  item.soft,
                )}
              >
                <IconTile icon={item.icon} tint={item.tint} className="size-14" />
                <div>
                  <h3 className="text-xl font-bold text-foreground lg:text-2xl">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{item.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------------------------- Values -------------------------------- */

export function AboutValues() {
  const valueTints = [tints.amber, tints.blue, tints.green, tints.pink];

  return (
    <section aria-labelledby="values-heading" className="bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          id="values-heading"
          eyebrow="Our values"
          title="What we stand for"
          highlight={["stand", "for"]}
        />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {coreValues.map((v, i) => (
            <StaggerItem key={v.title} className="h-full">
              <article className="group h-full rounded-3xl border border-paper-ink/8 bg-white p-6 text-center shadow-[0_16px_40px_-30px_rgba(16,24,64,0.4)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-28px_rgba(47,107,255,0.35)]">
                <IconTile
                  icon={v.icon}
                  tint={valueTints[i % valueTints.length]}
                  className="mx-auto size-14 transition-transform duration-500 group-hover:scale-105"
                />
                <h3 className="mt-5 text-lg font-bold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------- Technologies ------------------------------ */

/** Icon per technology kind, for the chips. */
const techIcon: Record<string, LucideIcon> = {
  "Apache Fineract": Landmark,
  Java: Server,
  "Spring Boot": Server,
  Angular: Layers,
  React: Layers,
  "Next.js": Layers,
  TypeScript: Code2,
  Flutter: Smartphone,
  MySQL: Database,
  MariaDB: Database,
};

/**
 * The real stack behind our products, read from data/products.ts so it stays
 * accurate ("Java 17" / "Java 21" fold into "Java"; generic entries dropped).
 */
const productTech = Array.from(
  new Set(
    products
      .flatMap((p) => p.technologies)
      .map((t) => (t.startsWith("Java ") ? "Java" : t))
      .filter((t) => t in techIcon),
  ),
);

export function AboutTech() {
  return (
    <section aria-labelledby="tech-heading" className="border-y border-paper-ink/8 bg-[#f7f9ff] py-12 lg:py-14">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <h2 id="tech-heading" className="text-xl font-bold text-foreground sm:text-2xl">
          Technologies behind our products
        </h2>
        <ul className="flex max-w-4xl flex-wrap justify-center gap-2.5">
          {productTech.map((item) => {
            const Icon = techIcon[item];
            return (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-paper-ink/8 bg-white px-3.5 py-1.5 text-sm font-medium text-foreground/80 shadow-[0_4px_12px_-8px_rgba(16,24,64,0.3)]"
              >
                <Icon className="size-3.5 text-brand-blue" aria-hidden="true" />
                {item}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
