import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors duration-200",
  {
    variants: {
      variant: {
        /* Default — subtle glass chip on dark surfaces. */
        default: "border-paper-ink/10 bg-paper-ink/[0.04] text-muted",
        accent: "border-brand-blue/25 bg-brand-blue/10 text-brand-blue-bright",
        violet: "border-brand-violet/25 bg-brand-violet/10 text-brand-violet-bright",
        cyan: "border-brand-cyan/25 bg-brand-cyan/10 text-brand-cyan",
        light: "border-paper-ink/10 bg-paper-ink/[0.04] text-paper-muted",
        outline: "border-paper-ink/15 bg-transparent text-muted",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-xs",
        lg: "px-4 py-1.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size, className }))} {...props} />;
}

export { Badge, badgeVariants };
