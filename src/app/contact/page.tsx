import { CalendarCheck, Clock, FileCheck2, Mail, MapPin, MessagesSquare, Phone, Sparkles } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getProduct } from "@/data/products";
import { productOrder, productStories } from "@/data/product-stories";
import { ContactForm, type ContactOption } from "@/components/sections/contact-form";
import { ProductHero } from "@/components/sections/product-hero";
import { StepsRow } from "@/components/sections/steps-row";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductIcon } from "@/components/ui/product-icon";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Book a free demo of our NBFC, microfinance, banking or HR software, or tell us what you need. Call, WhatsApp or email New Age Digital Solutions.",
  path: "/contact",
  keywords: ["contact", "free demo", "NBFC software demo"],
});

const { address, email, phone, phoneHref, hours, whatsapp, whatsappMessage } = siteConfig.contact;

const iconTile = "grid shrink-0 place-items-center bg-gradient-to-br text-white";

const options: ContactOption[] = [
  ...productOrder.map((slug) => ({
    id: slug,
    label: productStories[slug].label,
    name: getProduct(slug)?.name ?? productStories[slug].label,
    icon: <ProductIcon slug={slug} className="size-9" />,
  })),
  {
    id: "other",
    label: "Something else",
    name: "Something else",
    icon: (
      <span className={cn(iconTile, "size-9 rounded-[28%] from-[#f472b6] to-[#db2777]")}>
        <Sparkles className="size-1/2" aria-hidden="true" />
      </span>
    ),
  },
];

const details = [
  { label: "Call us", value: phone, href: phoneHref, icon: Phone, tile: "from-[#4f8bff] to-[#2448d8]" },
  {
    label: "WhatsApp",
    value: "Chat with us",
    href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
    icon: WhatsAppIcon,
    tile: "from-[#4ade80] to-[#16a34a]",
  },
  { label: "Email us", value: email, href: `mailto:${email}`, icon: Mail, tile: "from-[#a78bfa] to-[#6d28d9]" },
  {
    label: "Visit us",
    value: `${address.line1}, ${address.line2}, ${address.city}, ${address.state} ${address.postalCode}`,
    icon: MapPin,
    tile: "from-[#2dd4bf] to-[#0e9f9a]",
  },
  { label: "Office hours", value: hours, icon: Clock, tile: "from-[#fbbf24] to-[#d97706]" },
];

const steps = [
  { title: "We talk", text: "Tell us how you work today.", icon: MessagesSquare },
  { title: "You see a demo", text: "Free, and takes 30 minutes.", icon: CalendarCheck },
  { title: "You get a price", text: "Clear, and made for your setup.", icon: FileCheck2 },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        }}
      />

      <ProductHero
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        title={
          <>
            Let&apos;s find the <span className="text-gradient">right software.</span>
          </>
        }
        text="Book a free demo, or just ask us a question."
      />

      <section aria-label="Send a message" className="bg-white pb-16 lg:pb-20">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
          <ContactForm options={options} />

          {/* The footer hides its own contact cards when this list is on the page. */}
          <ul id="contact-details" className="grid grid-cols-1 divide-y divide-paper-ink/8 rounded-3xl bg-[#f5f8ff] px-5 py-1 sm:px-7 lg:auto-rows-fr">
            {details.map((item) => {
              const body = (
                <>
                  <span className={cn(iconTile, "size-12 rounded-2xl", item.tile)}>
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{item.label}</span>
                    <span className="mt-0.5 block text-sm font-semibold wrap-anywhere sm:text-base">{item.value}</span>
                  </span>
                </>
              );
              return (
                <li key={item.label} className="grid grid-cols-1 items-center">
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-4 py-5 transition-colors hover:text-brand-blue">
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="border-t border-paper-ink/6 bg-white py-16 lg:py-20">
        <div className="container-page max-w-5xl">
          <SectionHeading id="next-heading" eyebrow="What happens next" title="Simple from the start" highlight={["Simple"]} />
          <StepsRow steps={steps} />
        </div>
      </section>
    </>
  );
}
