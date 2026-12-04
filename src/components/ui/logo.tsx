import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Company mark — the real brand hexagon, cropped from the composite logo with a
 * transparent background so it drops cleanly onto any surface.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={512}
      height={512}
      sizes="40px"
      preload
      className={cn("size-9 object-contain", className)}
    />
  );
}

export function Logo({
  className,
  variant = "dark",
  showText = true,
}: {
  className?: string;
  /** "inverse" = white text, for dark backgrounds such as the footer. */
  variant?: "dark" | "light" | "inverse";
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl transition-opacity hover:opacity-90",
        className,
      )}
      aria-label={`${siteConfig.name} — home`}
    >
      <LogoMark className="size-9 shrink-0 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-105" />
      {showText ? (
        <span className="flex flex-col gap-1 leading-none whitespace-nowrap">
          <span
            className={cn(
              "font-display text-[0.95rem] font-semibold tracking-tight",
              variant === "dark" ? "text-foreground" : variant === "inverse" ? "text-white" : "text-paper-ink",
            )}
          >
            New Age
          </span>
          <span
            className={cn(
              "text-[0.65rem] font-medium tracking-[0.14em] uppercase",
              variant === "dark" ? "text-subtle" : variant === "inverse" ? "text-white/60" : "text-paper-muted",
            )}
          >
            Digital Solutions
          </span>
        </span>
      ) : null}
    </Link>
  );
}
