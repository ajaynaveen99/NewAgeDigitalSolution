"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts up to `value` once the element scrolls into view.
 *
 * Writes to the DOM node directly instead of through React state — a counter
 * ticking at 60fps through setState would re-render the subtree on every
 * frame. Renders the final value immediately under reduced motion.
 */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1.8,
  className,
}: CounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;

    if (reduceMotion) {
      node.textContent = `${prefix}${value}${suffix}`;
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        node.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix, prefix, duration, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {/* Server-rendered fallback: the real number, so there is no layout shift
          and no-JS visitors still see the stat. */}
      {`${prefix}${value}${suffix}`}
    </span>
  );
}
