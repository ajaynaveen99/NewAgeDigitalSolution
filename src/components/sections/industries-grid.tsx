import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Star, type LucideIcon } from "lucide-react";
import { industries } from "@/data/industries";
import { getProduct } from "@/data/products";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

/**
 * "Industries we serve" — everything visible at a glance, no clicking needed.
 * Our two core industries (where our products live) get large feature cards;
 * the rest sit in a compact grid below.
 *
 * 3D illustrations per industry, keyed by slug. Add an entry when an image is
 * saved to src/assets/industries/<slug>.png — e.g.
 *   import banking from "@/assets/industries/banking-and-financial-services.png";
 *   "banking-and-financial-services": banking,
 * Industries without an image fall back to a glossy 3D-style icon tile.
 */
const industryArt: Partial<Record<string, StaticImageData>> = {};

/** Industries shown as large feature cards, in order. */
const featuredSlugs = ["banking-and-financial-services", "microfinance-and-nbfc"];

/** Colour themes, cycled across the industries (matches Services / Why us). */
const themes = [
  { tile: "from-[#4f8bff] to-[#2448d8]", soft: "#eef3ff", glow: "rgba(47,107,255,0.30)" },
  { tile: "from-[#a78bfa] to-[#6d28d9]", soft: "#f4efff", glow: "rgba(124,63,228,0.30)" },
  { tile: "from-[#2dd4bf] to-[#0e9f9a]", soft: "#e9faf7", glow: "rgba(14,159,154,0.30)" },
  { tile: "from-[#f472b6] to-[#db2777]", soft: "#fdf0f7", glow: "rgba(219,39,119,0.25)" },
  { tile: "from-[#fbbf24] to-[#d97706]", soft: "#fff7e6", glow: "rgba(217,119,6,0.25)" },
  { tile: "from-[#34d399] to-[#059669]", soft: "#ecfdf5", glow: "rgba(5,150,105,0.25)" },
];

/** Shorter, friendlier names. */
const shortName = (name: string) => name.replace(" and ", " & ");

/** Clearer label where a product's own name doesn't say what it does. */
const productLabel: Record<string, string> = {
  "employee-productivity-suite": "HRMS & Payroll",
};

export function IndustriesGrid() {
  const featured = featuredSlugs
    .map((slug) => industries.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const others = industries.filter((i) => !featuredSlugs.includes(i.slug));

  return (
    <section id="industries" aria-labelledby="industries-heading" className="relative overflow-hidden bg-paper section-y">
      <div className="container-page relative">
        <SectionHeading
          id="industries-heading"
          variant="light"
          eyebrow="Industries we serve"
          title="Where Financial Expertise Meets Technology"
          highlight={["Financial", "Expertise"]}
          description="Our deepest knowledge is in banking, NBFC and microfinance. We bring the same domain-first approach to every industry we serve, so you spend less time explaining how your business works."
        />

        {/* Core industries */}
        <Stagger className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-6" stagger={0.08}>
          {featured.map((industry, i) => {
            const theme = themes[i % themes.length];
            const related = (industry.products ?? [])
              .map((slug) => getProduct(slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));
            return (
              <StaggerItem key={industry.slug} className="h-full">
                <article className="group flex h-full flex-col gap-6 rounded-3xl border border-paper-ink/8 bg-white p-5 shadow-[0_20px_50px_-32px_rgba(16,24,64,0.4)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(47,107,255,0.4)] sm:flex-row sm:items-center sm:p-6">
                  <Art industry={industry} theme={theme} size="lg" />

                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff7e6] px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-[#b45309] uppercase">
                      <Star className="size-3 fill-current" aria-hidden="true" />
                      Our core focus
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">{shortName(industry.name)}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{industry.summary}</p>

                    {related.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Our ready products">
                        {related.map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/products/${p.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-paper-ink/10 bg-paper px-3 py-1.5 text-[0.8rem] font-medium text-foreground/85 transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                            >
                              <p.icon className="size-3.5 text-brand-blue" aria-hidden="true" />
                              {productLabel[p.slug] ?? p.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Other industries */}
        <Stagger className="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-5" stagger={0.05}>
          {others.map((industry, i) => {
            const theme = themes[(i + featured.length) % themes.length];
            return (
              <StaggerItem key={industry.slug} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-paper-ink/8 bg-white p-5 shadow-[0_12px_32px_-26px_rgba(16,24,64,0.4)] transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-[0_22px_44px_-24px_rgba(47,107,255,0.35)]"
                >
                  <Art industry={industry} theme={theme} size="sm" />
                  <h3 className="mt-4 text-base font-bold text-foreground">{shortName(industry.name)}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{industry.summary}</p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

type Theme = (typeof themes)[number];

/** Industry artwork: the 3D illustration if we have one, else a glossy icon tile. */
function Art({
  industry,
  theme,
  size,
}: {
  industry: { slug: string; icon: LucideIcon };
  theme: Theme;
  size: "lg" | "sm";
}) {
  const art = industryArt[industry.slug];
  const lg = size === "lg";

  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden",
        lg ? "aspect-[4/3] w-full rounded-2xl sm:aspect-square sm:w-48" : "size-16 rounded-2xl",
      )}
      style={lg ? { backgroundColor: theme.soft } : undefined}
      aria-hidden="true"
    >
      {lg ? (
        <div
          className="absolute inset-[10%] rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)` }}
        />
      ) : null}

      {art ? (
        <Image
          src={art}
          alt=""
          sizes={lg ? "192px" : "64px"}
          className={cn("relative object-contain", lg ? "h-[88%] w-auto" : "size-full")}
        />
      ) : (
        <GlossyTile icon={industry.icon} tile={theme.tile} size={size} />
      )}
    </div>
  );
}

function GlossyTile({ icon: Icon, tile, size }: { icon: LucideIcon; tile: string; size: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <div className={cn("relative transition-transform duration-500 group-hover:-translate-y-1", lg ? "size-24 sm:size-28" : "size-14")}>
      <div
        className={cn(
          "absolute inset-0 translate-x-[5%] translate-y-[8%] rounded-[28%] bg-gradient-to-br opacity-70 brightness-75",
          tile,
        )}
      />
      <div
        className={cn(
          "relative grid size-full place-items-center overflow-hidden rounded-[28%] bg-gradient-to-br text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_14px_24px_-12px_rgba(16,24,64,0.45)]",
          tile,
        )}
      >
        <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
        <Icon className={cn("relative drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]", lg ? "size-11 sm:size-12" : "size-7")} />
      </div>
    </div>
  );
}
