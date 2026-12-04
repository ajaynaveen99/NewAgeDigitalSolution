"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [[index, direction], setState] = React.useState<[number, number]>([0, 0]);
  const [paused, setPaused] = React.useState(false);
  const reduceMotion = useReducedMotion();

  const count = testimonials.length;
  const active = testimonials[index];

  const paginate = React.useCallback(
    (dir: number) => setState(([i]) => [(i + dir + count) % count, dir]),
    [count],
  );

  // Autoplay, paused on hover/focus and disabled entirely under reduced motion
  // (an unstoppable rotation is a WCAG 2.2.2 problem, not just a taste one).
  React.useEffect(() => {
    if (paused || reduceMotion || count <= 1) return;
    const id = window.setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, paginate, count]);

  const slide = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
      }
    : {
        initial: { opacity: 0, x: direction >= 0 ? 40 : -40 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: direction >= 0 ? -40 : 40 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-y border-paper-ink/8 bg-ink-900 section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 size-[30rem] rounded-full bg-[radial-gradient(circle,var(--color-brand-violet)_0%,transparent_70%)] opacity-[0.13] blur-3xl"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Client feedback"
          title="What working with us is actually like"
          highlight={["actually"]}
          description="Placeholder quotes written in our clients' voice. Real, attributed testimonials replace these as we collect permission to publish them."
        />

        <div
          className="relative mx-auto mt-14 max-w-3xl lg:mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className="glass ring-gradient relative overflow-hidden rounded-xl2 p-7 after:opacity-100 sm:p-10"
            // Screen readers get the new quote announced without stealing focus.
            aria-live="polite"
            aria-atomic="true"
          >
            <Quote
              aria-hidden="true"
              className="absolute right-6 top-6 size-16 text-white/[0.04]"
            />

            {/* Fixed min-height stops the card resizing between quotes. */}
            <div className="relative min-h-56 sm:min-h-48">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure key={index} {...slide} className="flex h-full flex-col">
                  <blockquote className="flex-1">
                    <p className="text-lg leading-relaxed text-foreground sm:text-xl">
                      “{active.quote}”
                    </p>
                  </blockquote>

                  <figcaption className="mt-7 flex items-center gap-3.5">
                    {/* Initials avatar — replace with next/image when you have
                        a real headshot and permission to use it. */}
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(140deg,var(--color-brand-blue),var(--color-brand-violet))] font-display text-xs font-semibold text-white"
                    >
                      {active.initials}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground">
                        {active.role}
                      </span>
                      <span className="text-xs text-subtle">{active.company}</span>
                    </span>
                    <Badge variant="outline" size="sm" className="ml-auto hidden sm:inline-flex">
                      Sample
                    </Badge>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* ---- Controls ---- */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border border-paper-ink/10 bg-paper-ink/[0.03] text-muted transition-all duration-300 hover:border-brand-blue/40 hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
            </button>

            <ul className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <li key={t.company}>
                  <button
                    type="button"
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`Show testimonial ${i + 1} of ${count}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group grid h-8 place-items-center px-0.5"
                  >
                    <span
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-500 ease-[var(--ease-out-quint)]",
                        i === index
                          ? "w-7 bg-[linear-gradient(90deg,var(--color-brand-blue),var(--color-brand-cyan))]"
                          : "w-1.5 bg-paper-ink/20 group-hover:bg-paper-ink/40",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border border-paper-ink/10 bg-paper-ink/[0.03] text-muted transition-all duration-300 hover:border-brand-blue/40 hover:text-foreground"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
