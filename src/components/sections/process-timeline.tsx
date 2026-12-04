"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { processSteps } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/**
 * Development process timeline.
 *
 * GSAP ScrollTrigger scrubs a gradient progress line as the section passes
 * through the viewport, lighting each step as the line reaches it. This is the
 * one place GSAP is used — Motion handles everything else.
 *
 * Layout: single rail on the left below `lg`, centre rail with alternating
 * cards at `lg` and up. Both share the same DOM, so nothing is duplicated.
 */
export function ProcessTimeline() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const fillRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    // Under reduced motion the line renders fully drawn and every step is
    // active — same information, no scroll-linked movement. GSAP is never
    // even downloaded in that case.
    if (reduceMotion) return;

    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill) return;

    // `cancelled` guards against the effect being torn down while the dynamic
    // import is still in flight (fast navigation away from the page).
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // GSAP is imported here rather than at module scope so its ~46KB stays out
    // of the initial bundle — the animation cannot run before mount anyway.
    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // The progress line itself — scaleY only, so it stays on the compositor.
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 62%",
              end: "bottom 78%",
              scrub: 0.6,
            },
          },
        );

        // Light each step as the rail reaches it.
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]", root);
        steps.forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 68%",
            onEnter: () => step.setAttribute("data-active", "true"),
            onLeaveBack: () => step.setAttribute("data-active", "false"),
          });
        });
      }, root);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reduceMotion]);

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--color-brand-violet)_0%,transparent_70%)] opacity-[0.13] blur-3xl"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="How we work"
          title="A process with no surprises in it"
          highlight={["no", "surprises"]}
          description="Seven stages, every one of them visible to you. You always know what is happening, what is next, and what it costs."
        />

        <div ref={rootRef} className="relative mx-auto mt-16 max-w-5xl lg:mt-20">
          {/* ---- Rail ----
              Left-aligned on mobile, centred from lg. */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-[1.4375rem] w-px bg-paper-ink/8 lg:left-1/2 lg:-translate-x-1/2"
          >
            <div
              ref={fillRef}
              className={cn(
                "h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--color-brand-blue),var(--color-brand-violet),var(--color-brand-cyan))]",
                // Fully drawn when GSAP is not driving it.
                reduceMotion ? "scale-y-100" : "scale-y-0",
              )}
            />
          </div>

          <ol className="space-y-8 lg:space-y-0">
            {processSteps.map((step, i) => {
              const isRight = i % 2 === 1;

              return (
                <li
                  key={step.step}
                  data-step
                  data-active={reduceMotion ? "true" : "false"}
                  className="group relative pl-16 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-14 lg:pl-0 lg:last:pb-0"
                >
                  {/* ---- Node ---- */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-0 z-10 grid size-12 place-items-center rounded-2xl border transition-all duration-500 ease-[var(--ease-out-quint)]",
                      "border-paper-ink/10 bg-ink-850",
                      "group-data-[active=true]:border-brand-blue/50 group-data-[active=true]:bg-[linear-gradient(140deg,var(--color-brand-blue),var(--color-brand-violet))] group-data-[active=true]:shadow-[0_0_28px_-4px_rgba(59,123,255,0.7)]",
                      "lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2",
                    )}
                  >
                    <step.icon className="size-5 text-subtle transition-colors duration-500 group-data-[active=true]:text-white" />
                  </span>

                  {/* ---- Card ----
                      Column placement flips on alternating rows at lg. */}
                  <div
                    className={cn(
                      "lg:col-span-1",
                      isRight ? "lg:col-start-2 lg:pl-10" : "lg:col-start-1 lg:pr-10 lg:text-right",
                    )}
                  >
                    <article
                      className={cn(
                        "glass ring-gradient rounded-card p-5 transition-all duration-500 ease-[var(--ease-out-quint)] lg:p-6",
                        "group-data-[active=true]:after:opacity-100 group-data-[active=true]:-translate-y-0.5",
                      )}
                    >
                      <div
                        className={cn(
                          "flex items-center gap-2.5",
                          !isRight && "lg:justify-end",
                        )}
                      >
                        <span className="font-mono text-xs font-medium text-brand-cyan">
                          Step {String(step.step).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-gradient-to-r from-paper-ink/12 to-transparent lg:max-w-16"
                        />
                      </div>

                      <h3 className="mt-2.5 text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>

                      <ul
                        className={cn(
                          "mt-4 flex flex-wrap gap-1.5",
                          !isRight && "lg:justify-end",
                        )}
                      >
                        {step.deliverables.map((d) => (
                          <li
                            key={d}
                            className="inline-flex items-center gap-1 rounded-md border border-paper-ink/8 bg-paper-ink/[0.03] px-2 py-1 text-[0.7rem] text-subtle"
                          >
                            <Check className="size-3 text-brand-cyan" aria-hidden="true" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
