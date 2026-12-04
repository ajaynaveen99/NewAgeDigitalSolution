import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, Cloud, MonitorSmartphone } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getProduct, products } from "@/data/products";
import { productStories } from "@/data/product-stories";
import { CTA } from "@/components/sections/cta";
import { ProductHero, ProductShowpiece, demoHref } from "@/components/sections/product-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { ProductIcon } from "@/components/ui/product-icon";
import { StepScreen } from "@/components/ui/step-screen";
import { cn } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

/** Every product page is prerendered at build time. */
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return buildMetadata({
    title: `${product.name} | ${product.category}`,
    description: product.tagline,
    path: `/products/${product.slug}`,
    keywords: [product.name, product.category, ...product.audience],
  });
}

function productJsonLd(product: NonNullable<ReturnType<typeof getProduct>>) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.summary,
    applicationCategory: "BusinessApplication",
    operatingSystem: product.platforms.join(", "),
    url: `${siteConfig.url}/products/${product.slug}`,
    author: { "@type": "Organization", name: siteConfig.legalName },
    featureList: product.highlights,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  const story = productStories[slug];
  if (!product || !story) notFound();

  const { color, soft, tile } = story.theme;
  const chip = "inline-flex items-center gap-2 rounded-full border border-paper-ink/8 bg-white px-4 py-2 text-sm font-medium text-foreground/85";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: product.name, path: `/products/${product.slug}` },
            ]),
          ),
        }}
      />

      <ProductHero
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }, { name: product.name }]}
        icon={<ProductIcon slug={slug} className="size-16" />}
        title={product.name}
        text={story.line}
        art={<ProductShowpiece product={product} />}
      >
        <ul className="mt-6 flex flex-wrap gap-2.5">
          <li className={chip}>
            <MonitorSmartphone className="size-4" style={{ color }} aria-hidden="true" />
            {product.platforms.join(", ")}
          </li>
          <li className={chip}>
            <Cloud className="size-4" style={{ color }} aria-hidden="true" />
            {story.hosting}
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="group">
            <Link href={demoHref(product)}>
              Book a demo
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </ProductHero>

      {/* ---- How it works ---- */}
      <section aria-labelledby="how-heading" className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            id="how-heading"
            eyebrow="How it works"
            title="A day with the software"
            highlight={["software"]}
          />
          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {story.steps.map((step, i) => (
              <li key={step.title} className="group">
                <Reveal direction="up" delay={i * 0.08}>
                  <div className={cn("grid h-72 place-items-center rounded-3xl px-4", soft)}>
                    <StepScreen data={step.screen} color={color} />
                  </div>
                  <div className="mt-5 flex gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                      style={{ backgroundColor: color }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg leading-8 font-bold">{step.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- What's inside ---- */}
      <section aria-labelledby="inside-heading" className="bg-[#f7f9ff] py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading id="inside-heading" eyebrow="What's inside" title="Everything in one place" highlight={["one", "place"]} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {story.inside.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="flex h-full items-center gap-4 rounded-3xl border border-paper-ink/8 bg-white p-5">
                  <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white", tile)}>
                    <item.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">Who uses it</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {story.users.map((user) => (
                  <li key={user} className={chip}>
                    {user}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold">Works with</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {story.worksWith.map((item) => (
                  <li key={item.label}>
                    {item.slug ? (
                      <Link href={`/products/${item.slug}`} className={cn(chip, "py-1.5 pl-2 transition-colors hover:border-brand-blue/40")}>
                        <ProductIcon slug={item.slug} className="size-6" />
                        {item.label}
                      </Link>
                    ) : (
                      <span className={chip}>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Questions ---- */}
      <section aria-labelledby="faq-heading" className="bg-white pt-16 lg:pt-20">
        <div className="container-page max-w-3xl">
          <h2 id="faq-heading" className="text-center text-3xl font-bold sm:text-4xl">
            Common questions
          </h2>
          <div className="mt-8 divide-y divide-paper-ink/8 border-y border-paper-ink/8">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="group/faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open/faq:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="See it working."
        description={`A free 30-minute demo of ${product.name}, using your own example.`}
        highlight={["working."]}
      />
    </>
  );
}
