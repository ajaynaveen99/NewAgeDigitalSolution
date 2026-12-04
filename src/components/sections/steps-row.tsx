import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";

/** Three numbered steps joined by a dashed line. */
export function StepsRow({ steps }: { steps: { title: string; text: string; icon: LucideIcon }[] }) {
  return (
    <ol className="relative mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:mt-12">
      <li
        aria-hidden="true"
        className="absolute inset-x-[16.6%] top-10 hidden border-t-2 border-dashed border-brand-blue/25 sm:block"
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative">
          <Reveal direction="up" delay={i * 0.08} className="flex flex-col items-center text-center">
            <span className="relative grid size-20 place-items-center rounded-full border border-brand-blue/15 bg-[#eef3ff] text-brand-blue ring-8 ring-white">
              <step.icon className="size-8" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-brand-blue font-display text-sm font-bold text-white"
              >
                {i + 1}
              </span>
            </span>
            <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
            <p className="mt-1 text-[0.95rem] text-muted">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
