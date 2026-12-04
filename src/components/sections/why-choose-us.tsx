import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { whyChooseUs } from "@/data/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

/** One colour theme per card, in order. */
const themes = [
  {
    bar: "from-[#2f6bff] to-[#6b9bff]",
    tile: "bg-[#eef3ff] text-[#2f6bff]",
    check: "text-[#2f6bff]",
    button: "border-[#c9d7ff] bg-[#f4f7ff] text-[#2f6bff] hover:bg-[#2f6bff] hover:border-[#2f6bff] hover:text-white",
    glow: "hover:shadow-[0_30px_60px_-30px_rgba(47,107,255,0.45)]",
  },
  {
    bar: "from-[#7c3fe4] to-[#a78bfa]",
    tile: "bg-[#f4efff] text-[#7c3fe4]",
    check: "text-[#7c3fe4]",
    button: "border-[#ddd0fb] bg-[#f8f5ff] text-[#7c3fe4] hover:bg-[#7c3fe4] hover:border-[#7c3fe4] hover:text-white",
    glow: "hover:shadow-[0_30px_60px_-30px_rgba(124,63,228,0.45)]",
  },
  {
    bar: "from-[#0e9f9a] to-[#2dd4bf]",
    tile: "bg-[#e9faf7] text-[#0e9f9a]",
    check: "text-[#0e9f9a]",
    button: "border-[#bfeee6] bg-[#f1fcfa] text-[#0b8a86] hover:bg-[#0e9f9a] hover:border-[#0e9f9a] hover:text-white",
    glow: "hover:shadow-[0_30px_60px_-30px_rgba(14,159,154,0.45)]",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden bg-white section-y">
      <div className="container-page relative">
        <SectionHeading
          id="why-heading"
          eyebrow="Why choose us"
          title="We Understand Your Business. We Engineer Its Future."
          highlight={["Engineer", "Its", "Future."]}
          description="Combining deep financial domain knowledge with powerful technology, so your software still works, and still fits your business, years from now."
        />

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8" stagger={0.08}>
          {whyChooseUs.map((card, i) => {
            const t = themes[i % themes.length];
            return (
              <StaggerItem key={card.title} className="h-full">
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-paper-ink/8 bg-white p-7 shadow-[0_16px_40px_-28px_rgba(16,24,64,0.35)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-2 lg:p-8",
                    t.glow,
                  )}
                >
                  {/* Coloured top bar */}
                  <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", t.bar)} />

                  <span
                    className={cn(
                      "grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-105",
                      t.tile,
                    )}
                  >
                    <card.icon className="size-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 text-xl font-bold text-foreground">{card.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{card.description}</p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[0.95rem] text-foreground/85">
                        <CheckCircle2 className={cn("mt-0.5 size-[18px] shrink-0", t.check)} aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={cn(
                      "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors duration-300",
                      t.button,
                    )}
                  >
                    Get in Touch
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
