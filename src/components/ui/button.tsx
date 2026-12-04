import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-[var(--ease-out-quint)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:scale-[0.98] select-none",
  {
    variants: {
      variant: {
        /* Primary — gradient fill with a glow that intensifies on hover. */
        primary:
          "bg-[linear-gradient(100deg,var(--color-brand-blue),var(--color-brand-violet)_55%,var(--color-brand-cyan))] bg-[length:200%_auto] bg-left text-white shadow-[0_8px_30px_-8px_rgba(59,123,255,0.55)] hover:bg-right hover:shadow-[0_12px_44px_-8px_rgba(139,92,246,0.7)]",
        /* Secondary — glass surface for the lower-emphasis action. */
        secondary:
          "glass text-foreground hover:border-paper-ink/20 hover:bg-paper-ink/[0.07] hover:shadow-[0_10px_36px_-12px_rgba(59,123,255,0.4)]",
        outline:
          "border border-paper-ink/15 bg-transparent text-foreground hover:border-brand-blue/50 hover:bg-paper-ink/[0.04]",
        ghost: "text-muted hover:bg-paper-ink/[0.06] hover:text-foreground",
        light:
          "bg-paper-ink text-white hover:bg-[#141a33] shadow-[0_8px_28px_-10px_rgba(10,15,34,0.5)]",
        link: "text-brand-cyan underline-offset-4 hover:underline h-auto p-0 rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-sm [&_svg]:size-4",
        // 44px+ tall — comfortable touch target on mobile.
        md: "h-11 px-5 text-sm [&_svg]:size-4",
        lg: "h-13 px-7 text-base [&_svg]:size-[18px]",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}

export { Button, buttonVariants };
