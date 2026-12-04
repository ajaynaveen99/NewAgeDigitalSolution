import { stats } from "@/data/company";
import { products } from "@/data/products";
import { domainYears, siteConfig } from "@/lib/site";
import { Counter } from "@/components/animations/counter";
import { Reveal } from "@/components/animations/reveal";

/**
 * Home "Experience" strip — a short, light band right after the hero:
 * our financial-domain expertise on the left, headline numbers on the right.
 *
 * Numbers come from data/company.ts (stats) and data/products.ts, so updating
 * those files updates this section too.
 */

const shown = ["Projects delivered", "Happy clients"];

const figures = [
  { value: domainYears(), suffix: "+", label: "Years in financial software" },
  ...stats.filter((s) => shown.includes(s.label)).map((s) => ({ value: s.value, suffix: s.suffix, label: s.label })),
  { value: products.length, suffix: "", label: "Live products" },
];

export function Experience() {
  return (
    <section aria-labelledby="experience-heading" className="border-y border-paper-ink/8 bg-white py-12 lg:py-14">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <Reveal direction="up">
          <p className="text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">
            Since {siteConfig.domainSince}
          </p>
          <h2 id="experience-heading" className="mt-2 text-3xl leading-tight sm:text-4xl">
            Technology Built on <span className="text-gradient">Domain Expertise.</span>
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
            Since {siteConfig.domainSince}, transforming financial industry
            knowledge into intelligent software solutions.
          </p>
        </Reveal>

        <dl className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-paper-ink/10">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse items-center px-3 text-center">
              <dt className="mt-1 text-sm text-muted">{f.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-brand-blue sm:text-[2.6rem]">
                <Counter value={f.value} suffix={f.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
