import Image, { type StaticImageData } from "next/image";
import { CheckCircle2 } from "lucide-react";
import { domainYears, siteConfig } from "@/lib/site";
import { stats } from "@/data/company";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

import whoWeAre from "@/assets/about/who-we-are.png";
import whatWeDo from "@/assets/about/what-we-do.png";
import howWeWork from "@/assets/about/how-we-work.png";
import whereWeServe from "@/assets/about/where-we-serve.png";

/**
 * About page "at a glance" — four numbered cards: who we are, what we do,
 * how we work and where we serve. Numbers come from siteConfig.founded,
 * data/company.ts (stats) and data/products.ts, so they stay in sync.
 */

const projects = stats.find((s) => s.label === "Projects delivered");

type Card = {
  title: string;
  text: string;
  points: string[];
  image: StaticImageData;
  alt: string;
  color: string;
  soft: string;
};

const cards: Card[] = [
  {
    title: "Who We Are",
    text: `Our team has worked in NBFC, microfinance and banking since ${siteConfig.domainSince}. In ${siteConfig.founded} we founded ${siteConfig.legalName} to turn that knowledge into software.`,
    points: [
      `${domainYears()}+ years of financial domain expertise`,
      projects ? `${projects.value}${projects.suffix} projects delivered` : "Projects delivered across industries",
      "Direct support from the team that built it",
    ],
    image: whoWeAre,
    alt: "The New Age Digital Solutions team working together in the office",
    color: "#0e9f9a",
    soft: "#e9faf7",
  },
  {
    title: "What We Do",
    text: "Ready-to-use software products, plus the services to build and grow anything else your business needs.",
    points: [
      `${products.length} products for lending, banking and HR`,
      "Custom software, web and mobile apps",
      "Digital marketing and support",
    ],
    image: whatWeDo,
    alt: "Illustration of our services: web development, e-commerce, mobile apps, marketing, cloud and support",
    color: "#7c3fe4",
    soft: "#f4efff",
  },
  {
    title: "How We Work",
    text: "A simple four-step process, with working software you can see every two weeks.",
    points: ["Discover and plan", "Design and prototype", "Develop and test", "Deliver and support"],
    image: howWeWork,
    alt: "Our four steps: discover and plan, design and prototype, develop and test, deliver and support",
    color: "#2f6bff",
    soft: "#eef3ff",
  },
  {
    title: "Where We Serve",
    text: `Based in ${siteConfig.contact.address.city}, we serve businesses across India.`,
    points: [
      `${siteConfig.contact.address.city} and ${siteConfig.contact.address.state}`,
      "Clients across India",
      "Remote support, wherever you are",
    ],
    image: whereWeServe,
    alt: "Map of India with our Bengaluru head office connected to Mumbai, Pune, Hyderabad, Chennai, Delhi and Kolkata",
    color: "#d97706",
    soft: "#fff7e6",
  },
];

export function AboutOverview() {
  return (
    <section aria-labelledby="overview-heading" className="relative bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ff_100%)] py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          id="overview-heading"
          eyebrow="At a glance"
          title="Get to know New Age"
          highlight={["New", "Age"]}
          description="Who we are, what we do, how we work and where we serve, in one quick look."
        />

        <Stagger className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8" stagger={0.08}>
          {cards.map((card, i) => (
            <StaggerItem key={card.title} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-paper-ink/8 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(16,24,64,0.4)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(16,24,64,0.35)] sm:p-7">
                {/* Number + title */}
                <div className="flex items-center gap-4">
                  <span
                    className="grid size-14 shrink-0 place-items-center rounded-2xl border font-display text-xl font-bold"
                    style={{ color: card.color, backgroundColor: card.soft, borderColor: `${card.color}33` }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold sm:text-[1.65rem]" style={{ color: card.color }}>
                      {card.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-2 block h-[3px] w-10 rounded-full transition-[width] duration-500 group-hover:w-16"
                      style={{ backgroundColor: card.color }}
                    />
                  </div>
                </div>

                {/* Text + image */}
                <div className="mt-6 grid flex-1 items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                  <div>
                    <p className="text-[0.95rem] leading-relaxed text-muted">{card.text}</p>
                    <ul className="mt-5 space-y-2.5">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm font-medium text-foreground/85">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0" style={{ color: card.color }} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="overflow-hidden rounded-2xl ring-1 ring-paper-ink/6">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                      className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
