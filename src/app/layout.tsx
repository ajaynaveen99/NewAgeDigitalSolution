import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { organizationJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/animations/motion-provider";
import { FloatingContact } from "@/components/layout/floating-contact";

// Font files live in the project, so a build never depends on Google Fonts.
const inter = localFont({ src: "./fonts/inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const sora = localFont({ src: "./fonts/sora.woff2", weight: "400 700", variable: "--font-sora", display: "swap" });

// The rupee sign comes from a separate file, downloaded only on pages that use it.
const interRupee = localFont({
  src: "./fonts/inter-rupee.woff2",
  weight: "100 900",
  variable: "--font-inter-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});
const soraRupee = localFont({
  src: "./fonts/sora-rupee.woff2",
  weight: "400 700",
  variable: "--font-sora-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    // Interior pages supply their own title; this appends the brand.
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  alternates: { canonical: siteConfig.url },
  keywords: [
    "NBFC software",
    "microfinance software",
    "loan management software",
    "co-operative banking software",
    "gold loan software",
    "software development company",
    "custom software development",
    "web application development",
    "mobile app development",
    "enterprise software solutions",
    "AI and automation",
    "cloud and devops services",
    "digital transformation",
    "IT services",
  ],
  // `images` is omitted on purpose — app/opengraph-image.tsx and
  // app/twitter-image.tsx provide the card art for every route.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  // Never block pinch-zoom — capping it below 5 fails WCAG 1.4.4.
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // globals.css sets `scroll-behavior: smooth` for in-page anchor links.
      // This attribute tells Next to suspend it during route transitions —
      // without it, every navigation animates the scroll to the top instead
      // of landing there instantly, which reads as lag.
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sora.variable} ${interRupee.variable} ${soraRupee.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          // Organization/WebSite/ProfessionalService graph — static, built at compile time.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body className="flex min-h-svh flex-col bg-background text-foreground">
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
