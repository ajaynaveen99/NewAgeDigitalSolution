"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import { mainNav } from "@/lib/site";
import { getProduct, products } from "@/data/products";
import { productOrder } from "@/data/product-stories";
import { ProductIcon } from "@/components/ui/product-icon";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Menu content                                                               */
/* -------------------------------------------------------------------------- */

const productBlurb: Record<string, string> = {
  "digital-lending-platform": "Loans from sign-up to repayment",
  "employee-productivity-suite": "HRMS, payroll and field teams",
  "gold-loan-management": "Pledges, interest and auctions",
  "co-operative-banking-software": "Core banking for societies",
  "field-collection-app": "Collect payments in the field",
};

/** Same order as the Products page. */
const menuProducts = productOrder.map((slug) => getProduct(slug)).filter((p) => p !== undefined);

type MenuId = "products";
const menuFor: Record<string, MenuId> = { "/products": "products" };

/* -------------------------------------------------------------------------- */
/* Desktop navigation                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Desktop nav with a hover dropdown for Products.
 *
 * Menus open on pointer hover (with a short close delay so the pointer can
 * travel into the panel) and close the moment it leaves. Keyboard users open
 * them with the chevron button; Escape, a route change, clicking a link or
 * moving focus outside all close them.
 */
export function DesktopNav() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [openMenu, setOpenMenu] = React.useState<MenuId | null>(null);
  const closeTimer = React.useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120);
  };
  const close = () => {
    cancelClose();
    setOpenMenu(null);
  };

  // Close on route change (adjust state during render, as the header does).
  const [lastPath, setLastPath] = React.useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
  }

  // Escape closes.
  React.useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  React.useEffect(() => cancelClose, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <ul className="relative hidden items-center gap-1 lg:flex">
      {mainNav.map((item) => {
        const active = isActive(item.href);
        const menu = menuFor[item.href];
        const expanded = menu !== undefined && openMenu === menu;

        return (
          <li
            key={item.href}
            onMouseEnter={menu ? () => { cancelClose(); setOpenMenu(menu); } : undefined}
            onMouseLeave={menu ? scheduleClose : undefined}
            onBlur={
              menu
                ? (e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null);
                  }
                : undefined
            }
            className="flex items-center"
          >
            <span className="relative flex items-center">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={close}
                className={cn(
                  "relative z-10 flex items-center rounded-full py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200",
                  menu ? "pl-2.5 pr-1 xl:pl-3.5" : "px-2.5 xl:px-3.5",
                  active || expanded ? "text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
              {menu ? (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${menu}-menu`}
                  aria-label={`${expanded ? "Hide" : "Show"} ${item.label.toLowerCase()} menu`}
                  onClick={() => (expanded ? close() : setOpenMenu(menu))}
                  className={cn(
                    "relative z-10 grid size-7 place-items-center rounded-full pr-1 transition-colors xl:pr-2",
                    active || expanded ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("size-3.5 transition-transform duration-300", expanded && "rotate-180")}
                  />
                </button>
              ) : null}

              {active ? (
                // Border only: a 1.5px gradient ring in the logo colours with a
                // transparent inside (the mask cuts the fill out).
                <motion.span
                  layoutId="nav-active"
                  aria-hidden="true"
                  className="nav-active-ring absolute inset-0 rounded-full"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </span>

            {menu ? (
              <AnimatePresence>
                {expanded ? (
                  <motion.div
                    key={menu}
                    id={`${menu}-menu`}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    // Positioned against the <ul>, so the panel centres under the
                    // nav. The top padding bridges the gap for the pointer.
                    className="absolute left-1/2 top-full z-80 -translate-x-1/2 pt-4"
                  >
                    <ProductsPanel onNavigate={close} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/* Panels                                                                     */
/* -------------------------------------------------------------------------- */

const panelShell =
  "overflow-hidden rounded-2xl border border-paper-ink/8 bg-white shadow-[0_30px_70px_-28px_rgba(16,24,64,0.45),0_2px_6px_rgba(16,24,64,0.04)]";

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const demo = products.find((p) => p.video);

  return (
    <div className={cn(panelShell, "grid w-[min(44rem,calc(100vw-3rem))] grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]")}>
      <div className="p-3">
        <p className="px-3 pt-2 pb-2 text-xs font-semibold tracking-[0.14em] text-brand-blue uppercase">
          Ready-to-use products
        </p>
        <ul className="space-y-0.5">
          {menuProducts.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f5f8ff]"
              >
                <ProductIcon slug={product.slug} className="size-10 transition-transform duration-200 group-hover:scale-105" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{product.name}</span>
                  <span className="block truncate text-xs text-muted">{productBlurb[product.slug] ?? product.category}</span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-brand-blue opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Highlight panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(150deg,#2f6bff_0%,#5a46e6_55%,#7c3fe4_100%)] p-6 text-white">
        <div aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-12 -left-8 size-36 rounded-full bg-white/10" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide uppercase">
            <Sparkles className="size-3" aria-hidden="true" />
            Live with customers
          </span>
          <p className="mt-4 font-display text-lg leading-snug font-semibold">
            See a product working before you decide.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            We show you the product closest to your business in a free 30-minute demo.
          </p>
        </div>
        <div className="relative mt-6 flex flex-col gap-2">
          <Link
            href="/contact"
            onClick={onNavigate}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-white text-sm font-semibold text-brand-blue transition-transform hover:-translate-y-0.5"
          >
            Book a free demo
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {demo ? (
            <Link
              href={`/products/${demo.slug}#demo-video`}
              onClick={onNavigate}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/40 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Play className="size-3.5 fill-current" aria-hidden="true" />
              Watch HRMS demo
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile sub-menus                                                           */
/* -------------------------------------------------------------------------- */

/** Collapsible list of products inside the mobile menu. */
export function MobileSubmenu({ href }: { href: string }) {
  if (!menuFor[href]) return null;

  return (
    <details className="group/sub mt-1 mb-2 pl-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-brand-blue [&::-webkit-details-marker]:hidden">
        <ChevronDown className="size-4 transition-transform group-open/sub:rotate-180" aria-hidden="true" />
        {`All ${menuProducts.length} products`}
      </summary>
      <ul className="mt-1 flex flex-col gap-0.5">
        {menuProducts.map((product) => (
          <li key={product.slug}>
            <Link
              href={`/products/${product.slug}`}
              className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-paper-ink/[0.04]"
            >
              <ProductIcon slug={product.slug} className="size-8" />
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
