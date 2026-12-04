import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border border-paper-ink/10 bg-paper-ink/[0.03] px-4 py-2 text-sm text-foreground shadow-sm transition-colors duration-200",
        "placeholder:text-subtle",
        "hover:border-paper-ink/20",
        "focus-visible:border-brand-blue/60 focus-visible:bg-paper-ink/[0.05]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:bg-red-500/[0.04]",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
