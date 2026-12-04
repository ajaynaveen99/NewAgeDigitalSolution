import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { productStories } from "@/data/product-stories";
import { Aurora, GridBackdrop } from "@/components/ui/backdrop";
import { VideoLightbox } from "@/components/ui/video-lightbox";
import { GenericScreen, productScreens } from "@/components/ui/product-screens";
import { cn } from "@/lib/utils";

/** Contact link that pre-selects this product's demo in the form. */
export const demoHref = (product: Product) => `/contact?product=${product.slug}`;

/** Page header: text on the left and artwork on the right, or centred text when there is no artwork. */
export function ProductHero({
  breadcrumbs,
  icon,
  title,
  text,
  art,
  children,
}: {
  /** Trail; the entry without an href is the current page. */
  breadcrumbs: { name: string; href?: string }[];
  icon?: ReactNode;
  title: ReactNode;
  text: string;
  art?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_100%)] pt-28 pb-14 md:pt-36 lg:pt-40 lg:pb-16">
      <Aurora intensity="subtle" />
      <GridBackdrop />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white" />
      <div className={cn("container-page relative", art ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-14" : "text-center")}>
        <div className="hero-rise">
          <nav aria-label="Breadcrumb">
            <ol className={cn("flex flex-wrap items-center gap-1.5 text-xs", !art && "justify-center")}>
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.name} className="flex items-center gap-1.5">
                  {i > 0 ? <ChevronRight className="size-3 text-subtle" aria-hidden="true" /> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="text-subtle transition-colors hover:text-foreground">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-brand-blue">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {icon ? <div className="mt-7">{icon}</div> : null}
          <h1 className={cn("text-[2.3rem] leading-[1.1] font-bold sm:text-5xl xl:text-[3.2rem]", icon ? "mt-5 max-w-[9em] sm:max-w-[10.8em]" : "mt-6")}>
            {title}
          </h1>
          <p className={cn("mt-4 max-w-xl text-lg leading-relaxed text-muted", !art && "mx-auto")}>{text}</p>
          {children}
        </div>
        {art ? <div className="hero-rise [--d:0.15s]">{art}</div> : null}
      </div>
    </section>
  );
}

/** A product's demo video if it has one, otherwise its designed app screen. */
export function ProductShowpiece({ product }: { product: Product }) {
  if (product.video) {
    return (
      <div id="demo-video">
        <VideoLightbox src={product.video.src} poster={product.video.poster} title={product.video.title} />
      </div>
    );
  }
  const Screen = productScreens[product.slug] ?? GenericScreen;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "group relative h-80 overflow-hidden rounded-3xl ring-1 ring-paper-ink/6",
        productStories[product.slug]?.theme.soft,
      )}
    >
      <div className="absolute inset-0 bg-dots opacity-40 mask-fade" />
      <Screen />
    </div>
  );
}
