import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

interface PageSeoInput {
  title: string;
  description: string;
  /** Route path, e.g. "/products". Used for the canonical URL. */
  path: string;
  keywords?: string[];
}

/**
 * Builds a complete metadata object for a page: canonical URL, Open Graph and
 * Twitter cards. Every page calls this so nothing drifts out of sync.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoInput): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords: [
      "software development company",
      "custom software development",
      "web application development",
      "mobile app development",
      "enterprise software",
      "AI automation",
      "cloud and devops",
      ...keywords,
    ],
    alternates: { canonical: url },
    // Note: `images` is deliberately omitted. app/opengraph-image.tsx and
    // app/twitter-image.tsx supply the card art for every route via Next's
    // file convention — setting `images` here would override them.
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** Organization + website structured data, injected once in the root layout. */
export function organizationJsonLd() {
  const { address } = siteConfig.contact;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/icon.svg`,
        },
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        foundingDate: siteConfig.founded,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${address.line1}, ${address.line2}`,
          addressLocality: address.city,
          addressRegion: address.state,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            email: siteConfig.contact.email,
            contactType: "sales",
            areaServed: "Worldwide",
            availableLanguage: ["English"],
          },
        ],
        sameAs: [
          siteConfig.social.linkedin,
          siteConfig.social.instagram,
          siteConfig.social.facebook,
          siteConfig.social.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: siteConfig.legalName,
        image: `${siteConfig.url}/opengraph-image`,
        url: siteConfig.url,
        telephone: siteConfig.contact.phone,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${address.line1}, ${address.line2}`,
          addressLocality: address.city,
          addressRegion: address.state,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        },
        areaServed: "Worldwide",
      },
    ],
  };
}

/** Breadcrumb structured data for interior pages. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
