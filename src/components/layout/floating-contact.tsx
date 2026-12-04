"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquareText, Phone, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { cn } from "@/lib/utils";

/**
 * Persistent quick-contact controls: a vertical "Request a callback" tab on the
 * left edge and a call / WhatsApp / enquiry stack on the right. Hidden on the
 * contact page itself, where the form is already on screen.
 */
export function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;

  const { contact } = siteConfig;
  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  const actions = [
    {
      label: `Call us on ${contact.phone}`,
      tip: "Call us",
      href: contact.phoneHref,
      icon: <Phone className="size-5" aria-hidden="true" />,
      className: "bg-[linear-gradient(140deg,var(--color-brand-blue),var(--color-brand-violet))] shadow-[0_10px_28px_-8px_rgba(47,107,255,0.7)]",
      external: false,
      pulse: true,
    },
    {
      label: "Chat with us on WhatsApp",
      tip: "WhatsApp",
      href: whatsappHref,
      icon: <WhatsAppIcon className="size-6" />,
      className: "bg-[#25d366] shadow-[0_10px_28px_-8px_rgba(37,211,102,0.75)]",
      external: true,
      pulse: false,
    },
    {
      label: "Send us an enquiry",
      tip: "Enquire now",
      href: "/contact",
      icon: <MessageSquareText className="size-5" aria-hidden="true" />,
      className: "bg-[linear-gradient(140deg,var(--color-brand-violet),#5b21b6)] shadow-[0_10px_28px_-8px_rgba(124,63,228,0.7)]",
      external: false,
      pulse: false,
    },
  ];

  return (
    <>
      {/* Left edge — request a callback */}
      <Link
        href="/contact?topic=callback"
        className="fixed left-0 top-1/2 z-50 hidden -translate-y-1/2 items-center gap-1.5 rounded-r-lg bg-paper-ink px-1.5 py-3.5 text-[0.7rem] font-semibold tracking-wide text-white shadow-[0_12px_30px_-10px_rgba(10,15,34,0.6)] transition-[padding,background-color] duration-300 [writing-mode:vertical-rl] hover:bg-brand-blue hover:pl-2.5 min-[1400px]:flex"
      >
        <span className="rotate-180">Request a callback</span>
        <PhoneCall className="size-3.5 rotate-90" aria-hidden="true" />
      </Link>

      {/* Right edge — quick actions */}
      <ul className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-8 sm:right-6">
        {actions.map((a) => {
          const inner = (
            <>
              {a.pulse ? (
                <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-brand-blue/40 [animation-duration:2.4s]" />
              ) : null}
              {a.icon}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-paper-ink px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {a.tip}
              </span>
            </>
          );
          const cls = cn(
            "group relative isolate grid size-12 place-items-center rounded-full text-white transition-transform duration-300 ease-[var(--ease-out-quint)] hover:-translate-y-1 hover:scale-105 sm:size-14",
            a.className,
          );
          return (
            <li key={a.tip}>
              {a.external ? (
                <a href={a.href} target="_blank" rel="noopener noreferrer" aria-label={a.label} className={cls}>
                  {inner}
                </a>
              ) : a.href.startsWith("tel:") ? (
                <a href={a.href} aria-label={a.label} className={cls}>
                  {inner}
                </a>
              ) : (
                <Link href={a.href} aria-label={a.label} className={cls}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
