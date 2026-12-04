import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { productStories } from "@/data/product-stories";
import type { Product } from "@/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { demoHref } from "@/components/sections/product-hero";
import { VideoLightbox } from "@/components/ui/video-lightbox";
import { GenericScreen, productScreens } from "@/components/ui/product-screens";
import { cn } from "@/lib/utils";

/**
 * Home "Our products" section. The product with a demo video (HRMS) is the
 * large featured card; the other products follow as cards, each with a
 * designed app screen. Everything is visible without clicking.
 */

/** Card copy, shared with the product pages. The featured card has room for a little more. */
const copy: Record<string, { label?: string; line: string; points: string[] }> = {
  ...productStories,
  "employee-productivity-suite": {
    label: "HRMS & Payroll",
    line: "Run HR, payroll and field teams from one app, with a mobile app for every employee.",
    points: ["Attendance with GPS", "Indian payroll (PF, ESI, TDS)", "Leave and approvals in chat", "Mobile app for every employee"],
  },
};

/** Card order after the featured product. */
const order = ["digital-lending-platform", "gold-loan-management", "co-operative-banking-software", "field-collection-app"];

/** Outline button style shared by every "Book a demo" button. */
const demoButton = "border-brand-blue/30 text-brand-blue hover:border-brand-blue hover:bg-brand-blue/5";

export function ProductsShowcase() {
  const featured = products.find((p) => p.video);
  const others = order
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p) && p !== featured);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_100%)] section-y"
    >
      <div className="container-page relative">
        <SectionHeading
          id="products-heading"
          eyebrow="Our products"
          title="Five products. One team behind all of them."
          highlight={["Five", "products."]}
          description="Industry-focused software backed by two decades of financial domain experience. Built, run and supported by us for NBFCs, microfinance institutions, co-operative societies and businesses with large field teams."
        />

        {featured ? <FeaturedProduct product={featured} /> : null}

        <Stagger className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8" stagger={0.08}>
          {others.map((product) => (
            <StaggerItem key={product.slug} className="h-full">
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal direction="up" delay={0.1} className="mt-12 flex justify-center">
          <Button asChild variant="secondary" size="lg" className="group">
            <Link href="/products">
              Compare all products
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Points({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-foreground/85">
          <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-brand-blue" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProduct({ product }: { product: Product }) {
  const c = copy[product.slug];
  const video = product.video!;

  return (
    <Reveal direction="up" className="mt-12 lg:mt-14">
      <article className="relative overflow-hidden rounded-3xl border border-paper-ink/8 bg-white p-6 shadow-[0_30px_70px_-40px_rgba(16,24,64,0.45)] sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(124,63,228,0.16),transparent_70%)]"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff7e6] px-3 py-1 text-xs font-semibold text-[#b45309]">
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                Featured product
              </span>
              <span className="rounded-full bg-[#eef3ff] px-3 py-1 text-xs font-semibold text-brand-blue">
                {c?.label ?? product.category}
              </span>
              <span className="rounded-full border border-paper-ink/10 px-3 py-1 text-xs font-medium text-muted">
                {product.platforms.join(" · ")}
              </span>
            </div>

            <h3 className="mt-5 text-3xl leading-tight font-bold text-foreground sm:text-[2.2rem]">{product.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{c?.line ?? product.tagline}</p>

            {c ? <Points items={c.points} className="mt-6 sm:grid-cols-2" /> : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="group">
                <Link href={`/products/${product.slug}`}>
                  View product
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className={demoButton}>
                <Link href={demoHref(product)}>Book a demo</Link>
              </Button>
            </div>
          </div>

          <VideoLightbox src={video.src} poster={video.poster} title={video.title} />
        </div>
      </article>
    </Reveal>
  );
}

function ProductCard({ product }: { product: Product }) {
  const c = copy[product.slug];
  const Screen = productScreens[product.slug] ?? GenericScreen;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-paper-ink/8 bg-white shadow-[0_20px_50px_-34px_rgba(16,24,64,0.45)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(47,107,255,0.35)]">
      {/* Designed app screen */}
      <div
        aria-hidden="true"
        className={cn("relative h-64 overflow-hidden border-b border-paper-ink/6 sm:h-72", productStories[product.slug]?.theme.soft)}
      >
        <div className="absolute inset-0 bg-dots opacity-40 mask-fade" />
        <Screen />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#eef3ff] px-2.5 py-1 text-[0.7rem] font-semibold text-brand-blue">
            {product.category}
          </span>
          <span className="text-xs text-subtle">{product.platforms.join(" · ")}</span>
        </div>
        <h3 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">{product.name}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{c?.line ?? product.tagline}</p>

        {c ? <Points items={c.points} className="mt-5 flex-1" /> : <div className="flex-1" />}

        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild size="md" className="group/btn">
            <Link href={`/products/${product.slug}`}>
              View product
              <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="md" className={demoButton}>
            <Link href={demoHref(product)}>Book a demo</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
