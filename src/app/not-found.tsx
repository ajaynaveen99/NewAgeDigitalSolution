import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, LifeBuoy, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Aurora, GridBackdrop } from "@/components/ui/backdrop";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false, follow: true },
};

const suggestions = [
  {
    href: "/products",
    title: "Our Products",
    description: "Software for lending, banking and HR.",
    icon: LayoutGrid,
  },
  {
    href: "/about",
    title: "About Us",
    description: "Two decades of financial expertise.",
    icon: Compass,
  },
  {
    href: "/contact",
    title: "Contact Us",
    description: "Tell us what you are building.",
    icon: LifeBuoy,
  },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pt-24">
      <Aurora intensity="subtle" />
      <GridBackdrop />

      <div className="container-page relative py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            aria-hidden="true"
            className="font-display text-[6rem] font-bold leading-none tracking-tighter text-gradient sm:text-[9rem]"
          >
            404
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl">
            This page took a wrong turn
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            The page you are looking for does not exist, or it has moved. Here
            are a few places that might have what you need.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </div>

          <div className="mt-14 grid w-full gap-4 sm:grid-cols-3">
            {suggestions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group glass ring-gradient rounded-card p-5 text-left transition-all duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:after:opacity-100"
              >
                <item.icon
                  className="size-5 text-brand-cyan transition-transform duration-500 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h2 className="mt-3 text-sm font-semibold text-foreground">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
