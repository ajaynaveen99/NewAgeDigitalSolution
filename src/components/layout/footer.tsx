import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { domainYears, footerNav, siteConfig } from "@/lib/site";
import { products } from "@/data/products";
import { Logo } from "@/components/ui/logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/ui/social-icons";

const socials = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedInIcon },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, icon: FacebookIcon },
  { label: "YouTube", href: siteConfig.social.youtube, icon: YouTubeIcon },
];

/** Only the most-used links — the full lists live on their own pages. */
const productLinks = products.map((p) => ({
  href: `/products/${p.slug}`,
  label: p.slug === "employee-productivity-suite" ? "HRMS & Payroll" : p.name,
}));

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/products#services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const { contact } = siteConfig;
const { address } = contact;

const contactCards: { label: string; value: string; href?: string; icon: LucideIcon; tint: string }[] = [
  { label: "Call us", value: contact.phone, href: contact.phoneHref, icon: Phone, tint: "from-[#4f8bff] to-[#2448d8]" },
  { label: "Email us", value: contact.email, href: `mailto:${contact.email}`, icon: Mail, tint: "from-[#a78bfa] to-[#6d28d9]" },
  {
    label: "Visit us",
    value: `${address.line1}, ${address.city}, ${address.state}`,
    icon: MapPin,
    tint: "from-[#2dd4bf] to-[#0e9f9a]",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#0a0f22_0%,#0f1536_100%)] text-white">
      {/* Logo-colour hairline across the top */}
      <div aria-hidden="true" className="h-1 w-full bg-[linear-gradient(90deg,#2f6bff,#7c3fe4_50%,#22d3ee)]" />
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/4 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.35),transparent_65%)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(124,63,228,0.3),transparent_65%)] blur-3xl" />

      <div className="container-page relative pt-14 pb-8 lg:pt-16">
        {/* Get in touch */}
        <h2 className="sr-only [body:has(#contact-details)_&]:hidden">Get in touch</h2>
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3 [body:has(#contact-details)_&]:hidden">
          {contactCards.map((card) => {
            const body = (
              <>
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${card.tint} shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105`}
                >
                  <card.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">{card.label}</span>
                  <span className="mt-1 block text-[0.95rem] leading-snug font-medium break-words text-white">{card.value}</span>
                </span>
                {card.href ? (
                  <ArrowUpRight
                    className="ml-auto size-4 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            );
            const cls =
              "group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors duration-300 sm:p-5";
            return (
              <li key={card.label}>
                {card.href ? (
                  <a href={card.href} className={`${cls} hover:border-white/25 hover:bg-white/[0.08]`}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Main columns */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 [body:has(#contact-details)_&]:mt-0">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo variant="inverse" />
            <p className="mt-5 font-display text-lg leading-snug font-semibold text-white">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
              {domainYears()}+ years of financial domain expertise. Software for
              NBFCs, microfinance, co-operative banking and HR, plus custom
              software, apps and digital marketing.
            </p>
            <p className="mt-4 text-xs text-white/45">{contact.hours}</p>

            <ul className="mt-6 flex items-center gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${s.label}`}
                    className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-[linear-gradient(140deg,#2f6bff,#7c3fe4)] hover:text-white"
                  >
                    <s.icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <LinkColumn title="Products" links={productLinks} className="lg:col-span-4" />
          <LinkColumn title="Company" links={companyLinks} className="lg:col-span-3" />
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-xs text-white/50 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function LinkColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <span aria-hidden="true" className="mt-2 block h-0.5 w-8 rounded-full bg-[linear-gradient(90deg,#2f6bff,#7c3fe4)]" />
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center text-sm text-white/65 transition-colors hover:text-white"
            >
              <span
                aria-hidden="true"
                className="mr-0 h-px w-0 bg-[#7aa2ff] transition-all duration-300 group-hover:mr-2 group-hover:w-3"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
