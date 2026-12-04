import Image, { type StaticImageData } from "next/image";
import { getProduct } from "@/data/products";
import { productStories } from "@/data/product-stories";
import { cn } from "@/lib/utils";

/**
 * 3D icons by product slug. To add one, save it to src/assets/products/ and:
 *   import lending from "@/assets/products/digital-lending-platform.png";
 *   "digital-lending-platform": lending,
 * Products without an image show a glossy coloured tile instead.
 */
const art: Partial<Record<string, StaticImageData>> = {};

/** Decorative: always pair it with the product's name. Size it with `className`. */
export function ProductIcon({ slug, className }: { slug: string; className?: string }) {
  const image = art[slug];
  if (image) {
    return <Image src={image} alt="" sizes="128px" className={cn("shrink-0 object-contain", className)} />;
  }

  const Icon = getProduct(slug)?.icon;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-[28%] bg-gradient-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_20px_-10px_rgba(16,24,64,0.5)]",
        productStories[slug]?.theme.tile,
        className,
      )}
    >
      {Icon ? <Icon className="size-1/2" /> : null}
    </span>
  );
}
