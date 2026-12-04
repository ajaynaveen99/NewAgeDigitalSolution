import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full resize-y rounded-xl border border-paper-ink/10 bg-paper-ink/[0.03] px-4 py-3 text-sm text-foreground shadow-sm transition-colors duration-200",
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

export { Textarea };
