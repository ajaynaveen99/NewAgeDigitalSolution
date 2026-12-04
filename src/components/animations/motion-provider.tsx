"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Visitors who turn animations off get fades without movement. Set here, not
 * inside each component, so the page structure is the same for everyone and
 * React never has to redraw it on load.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
