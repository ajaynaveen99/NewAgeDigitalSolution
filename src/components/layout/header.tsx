"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { DesktopNav, MobileSubmenu } from "@/components/layout/nav-menus";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/ui/social-icons";

const socials = [
  { label: "Facebook", href: siteConfig.social.facebook, icon: FacebookIcon, hover: "hover:bg-[#1877f2]" },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedInIcon, hover: "hover:bg-[#0a66c2]" },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon, hover: "hover:bg-[linear-gradient(45deg,#f58529,#dd2a7b,#8134af)]" },
  { label: "YouTube", href: siteConfig.social.youtube, icon: YouTubeIcon, hover: "hover:bg-[#ff0000]" },
];

/** Contact strip above the main nav. Desktop/tablet only; collapses once the page scrolls. */
function TopBar({ hidden }: { hidden: boolean }) {
  const { contact } = siteConfig;
  return (
    <div
      className={cn(
        "hidden overflow-hidden bg-[linear-gradient(90deg,#0a0f22,#141b45_55%,#1b1350)] text-white/85 transition-[height,opacity] duration-500 ease-[var(--ease-out-quint)] md:block",
        hidden ? "h-0 opacity-0" : "h-10 opacity-100",
      )}
      aria-hidden={hidden || undefined}
    >
      <div className="container-page flex h-10 items-center justify-between gap-6 text-[0.8rem]">
        <div className="flex items-center gap-5">
          <a
            href={contact.phoneHref}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone className="size-3.5 text-brand-cyan-bright" aria-hidden="true" />
            {contact.phone}
          </a>
          <span aria-hidden="true" className="h-4 w-px bg-white/20" />
          <a
            href={`mailto:${contact.email}`}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="size-3.5 text-brand-cyan-bright" aria-hidden="true" />
            {contact.email}
          </a>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/20 xl:block" />
          <span className="hidden items-center gap-2 text-white/65 xl:inline-flex">
            <Clock className="size-3.5 text-brand-cyan-bright" aria-hidden="true" />
            {contact.hours}
          </span>
        </div>
        <ul className="flex items-center gap-1.5">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${s.label}`}
                tabIndex={hidden ? -1 : undefined}
                className={cn(
                  "grid size-7 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5",
                  s.hover,
                )}
              >
                <s.icon className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  // Swap to the blurred solid treatment once the hero starts scrolling away.
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes — including on back and
  // forward navigation. Adjusting state during render (rather than in an
  // effect) lets React re-render immediately without committing the stale
  // open menu to the screen first.
  const [lastPathname, setLastPathname] = React.useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Lock body scroll while the mobile menu is open, and restore whatever the
  // page had before rather than assuming it was scrollable.
  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Escape closes the menu.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-brand-blue focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-70 transition-all duration-500 ease-[var(--ease-out-quint)]",
          scrolled
            ? "border-b border-paper-ink/8 bg-ink-950/72 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_32px_-14px_rgba(10,15,34,0.16)]"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <TopBar hidden={scrolled} />
        <nav
          aria-label="Main navigation"
          className={cn(
            "container-page flex items-center justify-between transition-[height] duration-500 ease-[var(--ease-out-quint)]",
            scrolled ? "h-16 lg:h-18" : "h-20 lg:h-24",
          )}
        >
          <Logo />

          <DesktopNav />

          <div className="flex items-center gap-2">
            <Button asChild size="md" className="hidden lg:inline-flex">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-xl border border-paper-ink/10 bg-paper-ink/[0.04] text-foreground transition-colors hover:bg-paper-ink/[0.08] lg:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                {open ? (
                  <motion.span
                    key="close"
                    initial={reduceMotion ? false : { rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid place-items-center"
                  >
                    <X className="size-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={reduceMotion ? false : { rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid place-items-center"
                  >
                    <Menu className="size-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 z-60 overflow-y-auto border-t border-paper-ink/8 bg-ink-950/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.ul
              className="container-page flex flex-col gap-1 py-6"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: reduceMotion ? 0 : 0.05 } },
              }}
            >
              {mainNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-medium transition-colors",
                        active
                          ? "border-paper-ink/10 bg-paper-ink/[0.06] text-foreground"
                          : "border-transparent text-muted hover:bg-paper-ink/[0.04] hover:text-foreground",
                      )}
                    >
                      {item.label}
                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          "size-4 transition-opacity",
                          active ? "opacity-100 text-brand-cyan" : "opacity-30",
                        )}
                      />
                    </Link>
                    <MobileSubmenu href={item.href} />
                  </motion.li>
                );
              })}

              <motion.li
                className="mt-4"
                variants={{
                  hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                }}
              >
                <Button asChild size="lg" className="w-full">
                  <Link href="/contact">
                    Get a Free Consultation
                    <ArrowRight />
                  </Link>
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
