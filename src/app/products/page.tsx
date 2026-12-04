import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getProduct, products } from "@/data/products";
import { productLinks, productOrder, productStories } from "@/data/product-stories";
import { CTA } from "@/components/sections/cta";
import { ProductHero, ProductShowpiece, demoHref } from "@/components/sections/product-hero";
import { ServicesStrip } from "@/components/sections/services-strip";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { ProductIcon } from "@/components/ui/product-icon";
import { cn } from "@/lib/utils";
import productsHero from "@/assets/products/products-hero.png";

export const metadata = buildMetadata({
  title: "Products | Digital Lending, Employee Productivity, Gold Loan, Co-operative Banking & Field Collection",
  description:
    "Software products built and supported by New Age Digital Solutions: a Digital Lending Platform, an Employee Productivity Suite with payroll, Gold Loan Management, Co-operative Banking Software and a Field Collection App.",
  path: "/products",
  keywords: [
    "loan management software",
    "NBFC software",
    "HRMS software India",
    "gold loan software",
    "co-operative society software",
    "collection app",
  ],
});

/** Product catalogue structured data. */
function productsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Software products by New Age Digital Solutions",
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.tagline,
        applicationCategory: "BusinessApplication",
        operatingSystem: product.platforms.join(", "),
        url: `${siteConfig.url}/products/${product.slug}`,
        author: { "@type": "Organization", name: siteConfig.legalName },
      },
    })),
  };
}

const ordered = productOrder.map((slug) => getProduct(slug)).filter((p) => p !== undefined);

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
            ]),
          ),
        }}
      />

      <ProductHero
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
        title={
          <>
            Software that knows <span className="text-gradient">finance.</span>
          </>
        }
        text="Five ready-to-use products for NBFCs, co-operative societies, microfinance and growing teams."
        art={<ProductsPicture />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="group">
            <Link href="/contact">
              Book a demo
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </ProductHero>

      {/* ---- One row per product ---- */}
      {ordered.map((product, i) => {
        const story = productStories[product.slug];
        const flip = i % 2 === 1;
        return (
          <section
            key={product.slug}
            id={product.slug}
            aria-labelledby={`${product.slug}-heading`}
            className={cn("py-14 lg:py-20", flip ? "bg-[#f7f9ff]" : "bg-white")}
          >
            <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal direction="up" className={cn(flip && "lg:order-2")}>
                <ProductShowpiece product={product} />
              </Reveal>
              <Reveal direction="up" delay={0.08}>
                <h2 id={`${product.slug}-heading`} className="text-3xl leading-tight font-bold sm:text-4xl">
                  {product.name}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">{story.line}</p>
                <ul className="mt-6 space-y-3">
                  {story.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 font-medium text-foreground/85">
                      <CheckCircle2 className="size-5 shrink-0" style={{ color: story.theme.color }} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="md" className="group">
                    <Link href={`/products/${product.slug}`} aria-label={`See how ${product.name} works`}>
                      See how it works
                      <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="md">
                    <Link href={demoHref(product)} aria-label={`Book a demo of ${product.name}`}>
                      Book a demo
                    </Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* ---- How the products connect ---- */}
      <section aria-labelledby="connect-heading" className="bg-[#f7f9ff] py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            id="connect-heading"
            eyebrow="Better together"
            title="One connected system"
            highlight={["connected"]}
            description="Start with one product. Add another when you need it."
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2" stagger={0.07}>
            {productLinks.map((link) => (
              <StaggerItem key={link.from + link.to} className="h-full">
                <div className="h-full rounded-3xl border border-paper-ink/8 bg-white p-6 sm:p-7">
                  <div className="flex items-start">
                    <LinkedProduct slug={link.from} />
                    <span aria-hidden="true" className="mt-7 flex flex-1 items-center gap-2 px-1 text-brand-blue">
                      <span className="h-0 flex-1 border-t-2 border-dashed border-brand-blue/30" />
                      <link.icon className="size-5" />
                      <span className="h-0 flex-1 border-t-2 border-dashed border-brand-blue/30" />
                    </span>
                    <LinkedProduct slug={link.to} />
                  </div>
                  <p className="mt-5 text-center font-medium text-foreground/85">{link.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ServicesStrip />

      <CTA
        title="See any product live."
        description="A free 30-minute demo, using your own example."
        highlight={["live."]}
      />
    </>
  );
}

function LinkedProduct({ slug }: { slug: string }) {
  return (
    <span className="flex w-24 flex-col items-center gap-2 text-center text-sm leading-tight font-bold">
      <ProductIcon slug={slug} className="size-14" />
      {productStories[slug].label}
    </span>
  );
}

/** Header artwork. Its background is transparent, so it sits directly on the page. */
function ProductsPicture() {
  return (
    <Image
      src={productsHero}
      alt="A laptop connected to five products: co-operative banking, gold loans, HRMS, field collection and digital lending"
      preload
      quality={95}
      sizes="(min-width: 1344px) 620px, (min-width: 1024px) 50vw, 100vw"
      className="h-auto w-full animate-hero-float"
    />
  );
}
