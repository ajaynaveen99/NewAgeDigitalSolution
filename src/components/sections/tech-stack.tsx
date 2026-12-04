import { techCategories } from "@/data/tech";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

export function TechStack() {
  return (
    <section
      aria-labelledby="tech-heading"
      className="relative overflow-hidden border-y border-paper-ink/8 bg-ink-900 section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 mask-fade"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Technology stack"
          title="Current tools, chosen for longevity"
          highlight={["longevity"]}
          description="We pick technology you can still hire for in five years — not whatever launched last month."
        />

        <Stagger
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5"
          stagger={0.06}
        >
          {techCategories.map((category) => (
            <StaggerItem key={category.name} className="h-full">
              <article className="group glass ring-gradient h-full rounded-card p-6 transition-all duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:after:opacity-100">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-paper-ink/10 bg-[linear-gradient(140deg,rgba(59,123,255,0.16),rgba(139,92,246,0.1))] transition-colors duration-500 group-hover:border-brand-blue/40">
                    <category.icon
                      className="size-[18px] text-brand-blue-bright"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{category.name}</h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li key={item}>
                      {/* Clean text badges rather than logo tiles — keeps the
                          section calm and avoids ten mismatched brand marks. */}
                      <span className="inline-flex rounded-lg border border-paper-ink/8 bg-paper-ink/[0.03] px-2.5 py-1.5 text-xs font-medium text-muted transition-colors duration-300 hover:border-brand-cyan/35 hover:bg-brand-cyan/[0.06] hover:text-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
