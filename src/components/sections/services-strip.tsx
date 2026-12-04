import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { serviceCards } from "@/components/sections/services-grid";

/**
 * Short services section on the Products page. Every service card on the home
 * page links here (#services), so it uses the same six pictures and titles.
 */
export function ServicesStrip() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          id="services-heading"
          eyebrow="Our services"
          title="We also build for you"
          highlight={["for", "you"]}
        />
        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {serviceCards.map((card) => (
            <li key={card.slug} className="flex items-center gap-4">
              <Image src={card.image} alt="" sizes="80px" className="size-20 shrink-0" />
              <div>
                <h3 className="text-base font-bold text-foreground">{card.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{card.short}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Button asChild variant="secondary" size="lg" className="group">
            <Link href="/contact">
              Talk to us about a project
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
