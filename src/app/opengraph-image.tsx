import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.legalName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Inline the real brand mark as a data URI — Satori cannot fetch by URL at
// build time, so the transparent PNG is read straight off disk.
const markDataUri = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/logo-mark.png"),
).toString("base64")}`;

/**
 * Social share card, generated at build time.
 *
 * Next applies this to every route that does not define its own, so the
 * OG and Twitter cards stay on-brand without anyone maintaining a PNG.
 * Satori (the renderer) supports a subset of CSS — flexbox and gradients
 * only, no custom utilities.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #ffffff 0%, #f2f5fc 55%, #eaeff9 100%)",
          padding: 72,
          position: "relative",
        }}
      >
        {/* Accent glows */}
        <div
          style={{
            position: "absolute",
            top: -180,
            left: -120,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(47,107,255,0.22) 0%, rgba(47,107,255,0) 68%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -240,
            right: -140,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(124,63,228,0.20) 0%, rgba(124,63,228,0) 68%)",
            display: "flex",
          }}
        />

        {/* Brand lockup — the real mark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markDataUri} width={76} height={76} alt="" style={{ objectFit: "contain" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 600, color: "#0a0f22" }}>New Age</div>
            <div style={{ fontSize: 16, color: "#6b7a9e", letterSpacing: 2 }}>
              DIGITAL SOLUTIONS
            </div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              color: "#0a0f22",
              lineHeight: 1.1,
              letterSpacing: -1.5,
              maxWidth: 940,
              display: "flex",
            }}
          >
            Building Digital Solutions That Move Businesses Forward
          </div>
          <div style={{ fontSize: 26, color: "#4a5878", display: "flex" }}>
            {siteConfig.tagline}
          </div>
        </div>

        {/* Capability strip */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {["Custom Software", "Web & Mobile", "Cloud & DevOps", "AI Automation"].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  border: "1px solid rgba(10,15,34,0.12)",
                  background: "rgba(10,15,34,0.03)",
                  borderRadius: 9999,
                  padding: "10px 22px",
                  fontSize: 20,
                  color: "#4a5878",
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>

        {/* Bottom gradient rule */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "linear-gradient(90deg, #3b7bff 0%, #8b5cf6 50%, #22d3ee 100%)",
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
