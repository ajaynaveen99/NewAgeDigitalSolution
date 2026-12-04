import { clientLogos, stats } from "@/data/company";
import { Counter } from "@/components/animations/counter";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";

export function Trust() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="relative overflow-hidden border-y border-paper-ink/8 bg-ink-950 py-16 lg:py-20"
    >
      <div className="container-page relative">
        <Reveal direction="up">
          <h2
            id="trust-heading"
            className="text-center text-xs font-medium tracking-[0.2em] uppercase text-subtle"
          >
            Trusted by lenders, societies and growing businesses
          </h2>
        </Reveal>

        {/* ---- Client logo marquee ----
            Placeholder wordmarks. Swap `clientLogos` in data/company.ts for
            real client logos (use next/image inside the <li> when you do). */}
        <div className="relative mt-8 mask-fade-x">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
            {/* Duplicated once so the -50% translate loops seamlessly. The
                second copy is aria-hidden to avoid a doubled reading. */}
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? "true" : undefined}
                className="flex shrink-0 gap-3"
              >
                {clientLogos.map((logo) => (
                  <li
                    key={`${copy}-${logo}`}
                    className="flex h-14 shrink-0 items-center justify-center rounded-xl border border-paper-ink/8 bg-paper-ink/[0.02] px-6 transition-colors duration-300 hover:border-paper-ink/15"
                  >
                    <span className="whitespace-nowrap font-display text-sm font-medium tracking-tight text-subtle transition-colors duration-300 hover:text-muted">
                      {logo}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ---- Stats ---- */}
        <Stagger className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5" stagger={0.09}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="group glass ring-gradient relative h-full overflow-hidden rounded-card p-6 text-center transition-all duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:after:opacity-100 lg:p-7">
                {/* Glow that blooms on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 left-1/2 size-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--color-brand-blue)_0%,transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                />
                <span className="relative mx-auto grid size-11 place-items-center rounded-xl border border-paper-ink/8 bg-paper-ink/[0.04] transition-colors duration-500 group-hover:border-brand-blue/30">
                  <stat.icon className="size-5 text-brand-cyan" aria-hidden="true" />
                </span>
                <p className="relative mt-4 font-display text-3xl font-semibold tracking-tight lg:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} className="text-gradient" />
                </p>
                <p className="relative mt-1.5 text-sm text-muted">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
