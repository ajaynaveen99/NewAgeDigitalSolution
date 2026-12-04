import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a minimal, self-contained server bundle (.next/standalone) with
  // only the traced runtime dependencies — deployed to the EC2 host without
  // running `npm install` there (keeps the shared box's tight disk safe).
  output: "standalone",

  // Lets the dev server accept requests from other devices on the LAN, so you
  // can open the Network URL on a phone to check responsive layouts. Dev-only:
  // Next ignores this in production builds. Add your machine's LAN IP or
  // hostname here if it differs.
  allowedDevOrigins: ["192.168.0.51", "*.local"],

  // Rewrites barrel imports (`import { X } from "lucide-react"`) into direct
  // module paths so only the icons actually used are bundled. lucide-react
  // exports ~6000 icons; without this the barrel can defeat tree-shaking.
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  images: {
    // Modern formats first; Next falls back automatically for older browsers.
    formats: ["image/avif", "image/webp"],
    // Matches the breakpoints this design actually uses.
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    // Next 16 requires every quality used by an <Image> to be listed here.
    // 95 is reserved for detailed artwork (the home hero) where 75 visibly
    // softens small text.
    qualities: [75, 95],
  },

  // Strips the `X-Powered-By: Next.js` response header.
  poweredByHeader: false,

  // Redirects trailing-slash URLs to their canonical form.
  trailingSlash: false,

  // Pages that were removed. Temporary (307) so browsers don't cache them
  // forever in case a page comes back.
  async redirects() {
    return [
      { source: "/services", destination: "/products#services", permanent: false },
      { source: "/portfolio", destination: "/products", permanent: false },
      { source: "/industries", destination: "/#industries", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
