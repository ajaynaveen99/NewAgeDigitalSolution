"use client";

import * as React from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * When scroll animations start. The large top margin counts everything above
 * the screen as seen, so fast scrolling never leaves content hidden.
 */
export const revealViewport = { once: true, margin: "100000px 0px -5% 0px" };

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Direction the element travels in from. */
  direction?: Direction;
  delay?: number;
  duration?: number;
  /** Travel distance in px. */
  distance?: number;
  /** Render as something other than a div. */
  as?: "div" | "section" | "li" | "article" | "span";
}

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

/**
 * Scroll-triggered reveal. Animates opacity + transform only, so it stays on
 * the compositor. MotionProvider removes the movement for reduced motion.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 24,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={revealViewport}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  /** Gap between each child's start, in seconds. */
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "section";
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Staggers direct children that use the `staggerItem` variants (or
 * `<StaggerItem>`). Keep stagger values small — long chains make a page feel
 * slow rather than polished.
 */
export function Stagger({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  as = "div",
}: StaggerProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const MotionTag = motion[as];

  return (
    <MotionTag className={cn(className)} variants={staggerItem}>
      {children}
    </MotionTag>
  );
}
