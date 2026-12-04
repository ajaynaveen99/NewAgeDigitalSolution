"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { revealViewport } from "@/components/animations/reveal";

interface TextRevealProps {
  text: string;
  className?: string;
  /** Gap between each word's start, in seconds. */
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /**
   * Words matching these strings get the gradient treatment. Compared
   * case-insensitively with surrounding punctuation stripped.
   */
  highlight?: string[];
  /** Element id — lets a section point at this heading with aria-labelledby. */
  id?: string;
}

const normalise = (word: string) => word.toLowerCase().replace(/[^a-z0-9-]/g, "");

/**
 * Headline that rises in word by word when scrolled into view. Screen readers
 * get the full sentence from a visually hidden copy.
 */
export function TextRevealOnScroll({
  text,
  className,
  stagger = 0.035,
  as = "h2",
  highlight = [],
  id,
}: TextRevealProps) {
  const Tag = as;
  const words = text.split(" ");
  const highlightSet = React.useMemo(
    () => new Set(highlight.map(normalise)),
    [highlight],
  );

  const renderWord = (word: string) =>
    highlightSet.has(normalise(word)) ? (
      <span className="text-gradient">{word}</span>
    ) : (
      word
    );

  return (
    <Tag id={id} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "115%", opacity: 0 },
                show: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {renderWord(word)}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
