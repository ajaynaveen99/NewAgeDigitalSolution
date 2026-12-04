import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { TextRevealOnScroll } from "@/components/animations/text-reveal";
import { siteConfig } from "@/lib/site";

interface CTAProps {
  title?: string;
  description?: string;
  /** Words in `title` to render with the brand gradient. */
  highlight?: string[];
}

/**
 * Closing call to action. Reused at the bottom of every page — pass a
 * page-specific title/description to keep the message relevant.
 */
export function CTA({
  title = "Have a Software Idea? Let's Turn It Into Reality.",
  description = "Tell us what you are trying to build. We will tell you what it takes, what it costs, and whether we are the right team for it — in a free 30-minute consultation.",
  highlight = ["Reality."],
}: CTAProps) {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden section-y">
      <div className="container-page">
        <Reveal direction="up" distance={28} duration={0.7}>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-paper-ink/10 px-6 py-16 text-center sm:px-12 lg:px-16 lg:py-20">
            {/* ---- Gradient background ---- */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-20 bg-[linear-gradient(135deg,var(--color-ink-800),var(--color-ink-900)_45%,var(--color-ink-850))]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-grid opacity-60 mask-fade"
            />
            {/* ---- Animated glows ---- */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-[radial-gradient(circle,var(--color-brand-blue)_0%,transparent_70%)] opacity-30 blur-3xl animate-aurora"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-16 -z-10 size-96 rounded-full bg-[radial-gradient(circle,var(--color-brand-violet)_0%,transparent_70%)] opacity-30 blur-3xl animate-aurora [animation-delay:-9s]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/3 -z-10 size-72 rounded-full bg-[radial-gradient(circle,var(--color-brand-cyan)_0%,transparent_70%)] opacity-20 blur-3xl animate-aurora [animation-delay:-15s]"
            />

            <span className="inline-flex items-center gap-2 rounded-full border border-paper-ink/10 bg-paper-ink/[0.04] px-4 py-1.5 text-xs font-medium text-brand-cyan backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand-cyan animate-pulse-glow"
              />
              Free consultation — no obligation
            </span>

            <TextRevealOnScroll
              as="h2"
              text={title}
              highlight={highlight}
              className="mx-auto mt-6 max-w-3xl text-3xl leading-[1.14] sm:text-4xl lg:text-5xl"
            />

            <Reveal direction="up" delay={0.15}>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.25}>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="group">
                  <Link href="/contact">
                    Book a Free Consultation
                    <ArrowRight className="transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href={`mailto:${siteConfig.contact.email}`}>
                    <MessageSquare />
                    Contact Our Team
                  </a>
                </Button>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.35}>
              <p className="mt-7 text-xs text-subtle">
                Typical reply within one business day · {siteConfig.contact.hours}
              </p>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
