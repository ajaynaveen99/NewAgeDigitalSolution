import { cn } from "@/lib/utils";

/**
 * Decorative background layers. All are `aria-hidden` and pointer-events-none —
 * they are pure atmosphere and must never intercept a click or reach a
 * screen reader.
 */

/** Slow-drifting gradient blobs. Sits behind content, fades toward the edges. */
export function Aurora({
  className,
  intensity = "medium",
}: {
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
}) {
  const opacity = {
    subtle: "opacity-40",
    medium: "opacity-60",
    strong: "opacity-80",
  }[intensity];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        opacity,
        className,
      )}
    >
      <div className="absolute -left-[15%] -top-[20%] size-[46rem] rounded-full bg-[radial-gradient(circle,var(--color-brand-blue)_0%,transparent_65%)] opacity-25 blur-3xl animate-aurora [animation-delay:-4s]" />
      <div className="absolute -right-[12%] top-[8%] size-[40rem] rounded-full bg-[radial-gradient(circle,var(--color-brand-violet)_0%,transparent_65%)] opacity-25 blur-3xl animate-aurora [animation-delay:-11s]" />
      <div className="absolute bottom-[-25%] left-[28%] size-[38rem] rounded-full bg-[radial-gradient(circle,var(--color-brand-cyan)_0%,transparent_65%)] opacity-20 blur-3xl animate-aurora [animation-delay:-17s]" />
    </div>
  );
}

/** Faint technical grid, masked to fade out at the edges. */
export function GridBackdrop({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 mask-fade",
        variant === "dark" ? "bg-grid" : "bg-grid-light",
        className,
      )}
    />
  );
}

/** A single soft radial glow. Use sparingly — one per section at most. */
export function Glow({
  className,
  color = "blue",
}: {
  className?: string;
  color?: "blue" | "violet" | "cyan";
}) {
  const tint = {
    blue: "bg-[radial-gradient(circle,var(--color-brand-blue)_0%,transparent_70%)]",
    violet: "bg-[radial-gradient(circle,var(--color-brand-violet)_0%,transparent_70%)]",
    cyan: "bg-[radial-gradient(circle,var(--color-brand-cyan)_0%,transparent_70%)]",
  }[color];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full opacity-20 blur-3xl animate-pulse-glow",
        tint,
        className,
      )}
    />
  );
}

/** Hairline gradient rule used between sections. */
export function Divider({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("divider-glow w-full", className)} />;
}
