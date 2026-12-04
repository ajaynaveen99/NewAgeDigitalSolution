import { ArrowRight, FileText, Landmark, MessagesSquare, PackageCheck, ShieldCheck, Target, UserRoundCheck } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { jobs } from "@/data/jobs";
import { ProductHero } from "@/components/sections/product-hero";
import { StepsRow } from "@/components/sections/steps-row";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Join New Age Digital Solutions and build software for NBFCs, microfinance and banking. Open jobs in Java, Spring Boot, Node.js, Angular, Next.js and SQL.",
  path: "/careers",
  keywords: ["careers", "Java developer jobs", "Spring Boot jobs", "Node.js jobs", "Angular jobs", "fintech jobs Bengaluru"],
});

const { careersEmail } = siteConfig.contact;

/** Opens an email with the subject filled in, so people can attach a resume. */
const applyHref = (subject: string) => `mailto:${careersEmail}?subject=${encodeURIComponent(subject)}`;

const technologies = ["Java", "Spring Boot", "Node.js", "Next.js", "Angular", "SQL", "DBMS"];

const reasons = [
  {
    title: "Real products",
    text: "Your code runs in lending, banking and HR software.",
    icon: PackageCheck,
    tile: "from-[#4f8bff] to-[#2448d8]",
  },
  {
    title: "Learn finance",
    text: `Our team has worked in finance since ${siteConfig.domainSince}.`,
    icon: Landmark,
    tile: "from-[#a78bfa] to-[#6d28d9]",
  },
  {
    title: "Own your work",
    text: "Take a feature from the first idea to launch.",
    icon: Target,
    tile: "from-[#2dd4bf] to-[#0e9f9a]",
  },
  {
    title: "PF and ESI",
    text: "We provide both for our employees.",
    icon: ShieldCheck,
    tile: "from-[#fbbf24] to-[#d97706]",
  },
];

const steps = [
  { title: "Send your resume", text: "Email it with the job name.", icon: FileText },
  { title: "Talk to us", text: "A friendly chat about your work.", icon: MessagesSquare },
  { title: "Join the team", text: "Get your offer and start building.", icon: UserRoundCheck },
];

const iconTile = "grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white";

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
            ]),
          ),
        }}
      />

      <ProductHero
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Careers" }]}
        title={
          <>
            Build software that <span className="text-gradient">finance runs on.</span>
          </>
        }
        text="Join the team behind our lending, banking and HR products."
      >
        <ul aria-label="Technologies we work with" className="mt-7 flex flex-wrap justify-center gap-2.5">
          {technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-paper-ink/8 bg-white px-4 py-2 text-sm font-semibold text-foreground/85 shadow-[0_6px_16px_-10px_rgba(16,24,64,0.3)]"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button asChild size="lg" className="group">
            <a href="#open-jobs">
              See open jobs
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </ProductHero>

      {/* ---- Open jobs ---- */}
      <section id="open-jobs" aria-labelledby="jobs-heading" className="scroll-mt-8 bg-white py-16 lg:py-20">
        <div className="container-page max-w-5xl">
          <SectionHeading id="jobs-heading" eyebrow="We're hiring" title="Open jobs" highlight={["jobs"]} />
          <Stagger className="mt-10 grid gap-4 lg:mt-12" stagger={0.06}>
            {jobs.map((job) => (
              <StaggerItem key={job.title}>
                <article className="flex flex-col gap-5 rounded-3xl border border-paper-ink/8 bg-white p-5 shadow-[0_16px_40px_-32px_rgba(16,24,64,0.45)] transition-[border-color,box-shadow] duration-300 hover:border-brand-blue/30 hover:shadow-[0_22px_44px_-28px_rgba(47,107,255,0.4)] sm:p-6 md:flex-row md:items-center">
                  <div className="flex flex-1 items-center gap-4 sm:gap-5">
                    <span className={cn(iconTile, "size-14", job.tile)}>
                      <job.icon className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold sm:text-xl">{job.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{job.line}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {job.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-[#eef3ff] px-3 py-1.5 text-sm font-medium text-brand-blue"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <Button asChild size="md">
                      <a href={applyHref(`Application: ${job.title}`)} aria-label={`Apply for ${job.title}`}>
                        Apply
                      </a>
                    </Button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-center text-muted">
            Don&apos;t see your role?{" "}
            <a href={applyHref("Resume")} className="font-semibold text-brand-blue underline-offset-4 hover:underline">
              Send us your resume
            </a>
          </p>
        </div>
      </section>

      {/* ---- Why join us ---- */}
      <section aria-labelledby="why-heading" className="bg-[#f7f9ff] py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading id="why-heading" eyebrow="Why join us" title="Grow with us" highlight={["Grow"]} />
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4" stagger={0.06}>
            {reasons.map((reason) => (
              <StaggerItem key={reason.title} className="h-full">
                <div className="h-full rounded-3xl border border-paper-ink/8 bg-white p-6">
                  <span className={cn(iconTile, "size-14", reason.tile)}>
                    <reason.icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{reason.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{reason.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---- How to apply ---- */}
      <section aria-labelledby="apply-heading" className="bg-white py-16 lg:py-20">
        <div className="container-page max-w-5xl">
          <SectionHeading id="apply-heading" eyebrow="How to apply" title="Three simple steps" highlight={["simple"]} />
          <StepsRow steps={steps} />
          <p className="mt-12 text-center text-muted">
            Write to us at{" "}
            <a href={applyHref("Resume")} className="font-semibold text-brand-blue underline-offset-4 hover:underline">
              {careersEmail}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
