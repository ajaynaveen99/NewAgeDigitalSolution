import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Aurora, GridBackdrop } from "@/components/ui/backdrop";
import heroIllustration from "@/assets/hero-illustration.png";
import { products } from "@/data/products";
import { domainYears, siteConfig } from "@/lib/site";

const points = ["Live with customers", "Configured to your rules", "Cloud or on-premise"];

/** Clearer chip labels where a product's short name doesn't say what it is. */
const productLabel: Record<string, string> = {
  "employee-productivity-suite": "HRMS & Payroll",
  "co-operative-banking-software": "Co-op Core Banking",
};

/** Stagger delay for the CSS entrance animation. */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/**
 * Home hero. Entrance animation is pure CSS (`hero-rise` in globals.css), so
 * the server-rendered HTML is fully visible even before JavaScript loads.
 */
export function Hero() {
  // Only the HRMS (Employee Productivity Suite) has a recorded demo so far.
  const demo = products.find((p) => p.video);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_70%)] pt-28 pb-16 md:pt-36 lg:pt-40 lg:pb-20">
      <Aurora intensity="subtle" />
      <GridBackdrop />
      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:gap-4 xl:gap-6">
          <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
            <span
              className="hero-rise inline-flex items-center gap-2 rounded-full border-2 border-brand-blue/25 bg-white px-4 py-1.5 text-sm font-semibold text-brand-blue shadow-[0_6px_20px_-10px_rgba(47,107,255,0.5)]"
              style={d(0)}
            >
              <Award className="size-4" aria-hidden="true" />
              Since {siteConfig.domainSince}{" "}&middot;{" "}NBFC, Microfinance &amp; Banking Software
            </span>

            <h1
              className="hero-rise mt-6 text-[2.4rem] leading-[1.1] font-bold sm:text-[3.2rem] lg:text-[2.2rem] xl:text-[2.55rem] min-[1440px]:text-[3rem]"
              style={d(0.1)}
            >
              Built on Experience.
              <br />
              <span className="text-gradient">Driven by Innovation.</span>
            </h1>

            <p className="hero-rise mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-[1.05rem] lg:max-w-[26rem] min-[1440px]:max-w-[27rem]" style={d(0.2)}>
              {domainYears()}+ years of NBFC, microfinance and banking expertise,
              built into ready-to-use software. We also build custom software,
              websites and mobile apps, and run digital marketing.
            </p>

            <div className="hero-rise mt-6 w-full" style={d(0.3)}>
              <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">Our products</p>
              <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-paper-ink/10 bg-white px-3 py-1.5 text-[0.8rem] font-medium text-foreground/85 shadow-[0_4px_14px_-8px_rgba(16,24,64,0.25)] transition-colors duration-200 hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      <product.icon className="size-3.5 text-brand-blue" aria-hidden="true" />
                      {productLabel[product.slug] ?? product.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-rise mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" style={d(0.4)}>
              <Button asChild size="lg" className="group">
                <Link href="/contact">
                  Book a Free Demo
                  <ArrowRight className="transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-x-1" />
                </Link>
              </Button>
              {demo ? (
                <Button asChild variant="secondary" size="lg">
                  <Link href={`/products/${demo.slug}#demo-video`}>
                    <Play className="fill-current" />
                    Watch HRMS Demo
                  </Link>
                </Button>
              ) : null}
            </div>
            {demo ? (
              <p className="hero-rise mt-3 max-w-md text-xs leading-relaxed text-subtle" style={d(0.45)}>
                The video shows our {demo.name}{" "}(HRMS &amp; payroll). Live
                demos of every other product are available on request.
              </p>
            ) : null}

            <ul
              className="hero-rise mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-paper-ink/8 pt-5 lg:justify-start"
              style={d(0.5)}
            >
              {points.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80">
                  <CheckCircle2 className="size-4 text-emerald-500" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-rise relative -mx-5 sm:-mx-8 lg:ml-0 lg:-mr-2 min-[1440px]:-mr-10" style={d(0.2)}>
            {/* Soft tint behind the art so its feathered edges land on blue, not white */}
            <div
              aria-hidden="true"
              className="absolute inset-[-6%_-4%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(203,219,255,0.9),rgba(221,229,255,0.55)_60%,transparent)] blur-2xl"
            />
            {/* Enlarged with real width (not a CSS scale, which stretches the
                bitmap and blurs it) and lifted on its own layer — hero-rise owns
                the wrapper's transform, the float owns the inner one. Grows
                mostly leftward so the right edge stays on screen. */}
            <div className="lg:-ml-[11%] lg:w-[116%] lg:-translate-y-10 xl:-translate-y-12">
              <div className="animate-hero-float">
                <Image
                  src={heroIllustration}
                  alt="New Age dashboard on a laptop and phone, surrounded by tiles for cloud solutions, custom software, custom ERP, web and mobile apps, HR and payroll, AI and automation, and secure, reliable hosting"
                  placeholder="blur"
                  preload
                  quality={95}
                  // Desktop asks for the full-resolution source so the browser
                  // only ever scales it down; phones still get a smaller file.
                  sizes="(min-width: 1024px) 1376px, 100vw"
                  className="mask-feather h-auto w-full select-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
