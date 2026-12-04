import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import { TextRevealOnScroll } from "@/components/animations/text-reveal";

interface SectionHeadingProps {
  /** Small label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Words in `title` to render with the brand gradient. */
  highlight?: string[];
  align?: "left" | "center";
  variant?: "dark" | "light";
  className?: string;
  /** Heading level — keeps the document outline correct per page. */
  as?: "h1" | "h2" | "h3";
  /** Id for the heading element, for the section's aria-labelledby. */
  id?: string;
}

/**
 * Shared section header: eyebrow chip, animated title and supporting line.
 * Every section uses this so type scale and rhythm stay identical site-wide.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  highlight = [],
  align = "center",
  variant = "dark",
  className,
  as = "h2",
  id,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal direction="up" distance={14} duration={0.5}>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide uppercase",
              variant === "dark"
                ? "border-paper-ink/10 bg-paper-ink/[0.04] text-brand-cyan"
                : "border-paper-ink/10 bg-paper-ink/[0.03] text-brand-blue",
            )}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-brand-cyan animate-pulse-glow"
            />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <TextRevealOnScroll
        as={as}
        id={id}
        text={title}
        highlight={highlight}
        className={cn(
          "text-3xl leading-[1.12] sm:text-4xl md:text-[2.75rem] lg:text-5xl",
          centered && "max-w-4xl",
          variant === "dark" ? "text-foreground" : "text-paper-ink",
        )}
      />

      {description ? (
        <Reveal direction="up" delay={0.12} distance={16}>
          <p
            className={cn(
              "text-base leading-relaxed sm:text-lg",
              centered ? "mx-auto max-w-2xl" : "max-w-2xl",
              variant === "dark" ? "text-muted" : "text-paper-muted",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
