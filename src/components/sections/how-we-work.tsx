import Image, { type StaticImageData } from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

// Illustrations already include their ring and step icon. Each is a white
// disc on a white square, so a circular mask is all they need.
import discover from "@/assets/process/discover.png";
import design from "@/assets/process/design.png";
import develop from "@/assets/process/develop.png";
import support from "@/assets/process/support.png";

type Step = {
  title: string;
  text: string;
  image: StaticImageData;
  /** Title + accent colour. */
  color: string;
  /** Glow behind the circle on hover. */
  glow: string;
};

/**
 * Home "How we work" — four simple steps from first conversation to ongoing
 * support. A condensed, plain-words version of the full process in
 * data/process.ts.
 */
const steps: Step[] = [
  {
    title: "Discover",
    text: "We learn how your business works, who will use the software and what success looks like.",
    image: discover,
    color: "#0e9f9a",
    glow: "rgba(14,159,154,0.35)",
  },
  {
    title: "Design",
    text: "We plan every screen and show you a clickable preview before any coding starts.",
    image: design,
    color: "#2f6bff",
    glow: "rgba(47,107,255,0.35)",
  },
  {
    title: "Develop",
    text: "We build in short cycles, test as we go and show you working software every two weeks.",
    image: develop,
    color: "#7c3fe4",
    glow: "rgba(124,63,228,0.35)",
  },
  {
    title: "Support",
    text: "We launch smoothly, keep watch after go-live and stay with you for updates and fixes.",
    image: support,
    color: "#0e9f9a",
    glow: "rgba(14,159,154,0.35)",
  },
];

export function HowWeWork() {
  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f2f6ff_0%,#f7f9ff_100%)] section-y"
    >
      <div className="container-page relative">
        <SectionHeading
          id="process-heading"
          eyebrow="How we work"
          title="From first idea to live software"
          highlight={["live", "software"]}
          description="A simple four-step process. You see real progress at every stage, not just at the end."
        />

        <div className="relative mt-14 lg:mt-16">
          {/* Wavy connector behind the circles (desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="absolute inset-x-[10%] top-[100px] hidden h-10 w-[80%] -translate-y-1/2 lg:block xl:top-[120px]"
          >
            <defs>
              <linearGradient id="process-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#5eead4" />
                <stop offset="0.5" stopColor="#7aa2ff" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <path
              d="M0 20 Q 83 0 167 20 T 333 20 T 500 20 T 667 20 T 833 20 T 1000 20"
              fill="none"
              stroke="url(#process-line)"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <Stagger className="relative grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-6" stagger={0.1}>
            {steps.map((step, i) => (
              <StaggerItem key={step.title}>
                <article className="group flex flex-col items-center text-center">
                  {/* Illustration */}
                  <div className="relative size-56 lg:size-[200px] xl:size-[240px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: `radial-gradient(circle, ${step.glow} 0%, transparent 70%)` }}
                    />
                    <Image
                      src={step.image}
                      alt=""
                      sizes="(min-width: 1280px) 240px, (min-width: 1024px) 200px, 224px"
                      className="relative size-full rounded-full bg-white shadow-[0_18px_40px_-22px_rgba(16,24,64,0.35)] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-2 group-hover:scale-[1.04]"
                    />
                    <span
                      className="absolute -top-1 right-3 grid size-9 place-items-center rounded-full bg-white font-display text-sm font-bold shadow-[0_6px_16px_-6px_rgba(16,24,64,0.35)] transition-transform duration-500 group-hover:-translate-y-2"
                      style={{ color: step.color }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Text */}
                  <h3
                    className="mt-7 font-display text-2xl font-bold tracking-[0.18em] uppercase"
                    style={{ color: step.color }}
                  >
                    {step.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={cn("mt-3 block h-[3px] w-10 rounded-full transition-[width] duration-500 ease-[var(--ease-out-quint)] group-hover:w-20")}
                    style={{ backgroundColor: step.color }}
                  />
                  <p className="mt-4 max-w-[17rem] text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
