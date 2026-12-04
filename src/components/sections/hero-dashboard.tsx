"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Activity, ArrowUpRight, Cpu, Database, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const bars = [38, 52, 44, 68, 58, 82, 74, 94];
const areaPath =
  "M0 78 L0 62 C 14 58, 26 44, 42 46 C 58 48, 66 32, 82 30 C 98 28, 108 16, 124 12 C 140 8, 152 18, 168 10 L 168 78 Z";
const linePath =
  "M0 62 C 14 58, 26 44, 42 46 C 58 48, 66 32, 82 30 C 98 28, 108 16, 124 12 C 140 8, 152 18, 168 10";

const tiles = [
  { label: "Uptime", value: "99.98%", icon: Activity, tint: "text-brand-cyan" },
  { label: "Deploys", value: "1,284", icon: Zap, tint: "text-brand-violet-bright" },
  { label: "Latency", value: "84ms", icon: Cpu, tint: "text-brand-blue-bright" },
];

const rows = [
  { name: "api-gateway", status: "Healthy", tint: "bg-emerald-400" },
  { name: "payments-svc", status: "Healthy", tint: "bg-emerald-400" },
  { name: "sync-worker", status: "Deploying", tint: "bg-brand-cyan" },
];

/**
 * Abstract product console used as the hero illustration.
 *
 * Built from DOM + inline SVG rather than a bitmap: it stays sharp on any
 * display, adds no image request to LCP, and every animation here is
 * transform/opacity only.
 */
export function HeroDashboard() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="relative w-full" aria-hidden="true">
      {/* Glow pooled behind the panel */}
      <div className="pointer-events-none absolute inset-0 -z-10 scale-90 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,var(--color-brand-blue)_0%,transparent_65%)] opacity-25 blur-3xl" />

      <motion.div
        {...(reduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: 28, rotateX: 8 },
              animate: { opacity: 1, y: 0, rotateX: 0 },
              transition: { duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
            })}
        className="glass relative overflow-hidden rounded-xl2 p-4 shadow-[0_40px_90px_-36px_rgba(10,15,34,0.25)] sm:p-5"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-paper-ink/8 pb-3.5">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-paper-ink/15" />
            <span className="size-2.5 rounded-full bg-paper-ink/15" />
            <span className="size-2.5 rounded-full bg-paper-ink/15" />
          </div>
          <div className="ml-1 flex items-center gap-2 rounded-md bg-paper-ink/[0.04] px-2.5 py-1">
            <ShieldCheck className="size-3 text-emerald-400" />
            <span className="font-mono text-[0.6rem] text-subtle">console.newage.app</span>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            <span className="text-[0.6rem] font-medium text-subtle">Live</span>
          </div>
        </div>

        {/* Stat tiles */}
        <motion.div className="mt-4 grid grid-cols-3 gap-2.5">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.label}
              {...enter(0.5 + i * 0.08)}
              className="rounded-xl border border-paper-ink/8 bg-paper-ink/[0.03] p-2.5 sm:p-3"
            >
              <tile.icon className={cn("size-3.5", tile.tint)} />
              <p className="mt-2 font-display text-sm font-semibold text-foreground sm:text-base">
                {tile.value}
              </p>
              <p className="text-[0.6rem] text-subtle">{tile.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Area chart */}
        <motion.div
          {...enter(0.78)}
          className="mt-3 rounded-xl border border-paper-ink/8 bg-paper-ink/[0.03] p-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-[0.65rem] font-medium text-muted">Throughput</p>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-400/10 px-1.5 py-0.5 text-[0.55rem] font-medium text-emerald-400">
              <ArrowUpRight className="size-2.5" />
              24.6%
            </span>
          </div>

          <svg
            viewBox="0 0 168 78"
            className="mt-2 h-16 w-full sm:h-20"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-brand-blue)" stopOpacity="0.45" />
                <stop offset="100%" stopColor="var(--color-brand-blue)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--color-brand-blue)" />
                <stop offset="55%" stopColor="var(--color-brand-violet)" />
                <stop offset="100%" stopColor="var(--color-brand-cyan)" />
              </linearGradient>
            </defs>

            <motion.path
              d={areaPath}
              fill="url(#hero-area)"
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.8, delay: 1.5 },
                  })}
            />
            <motion.path
              d={linePath}
              fill="none"
              stroke="url(#hero-line)"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              {...(reduceMotion
                ? {}
                : {
                    initial: { pathLength: 0 },
                    animate: { pathLength: 1 },
                    transition: { duration: 1.5, delay: 0.9, ease: "easeInOut" },
                  })}
            />
          </svg>
        </motion.div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {/* Bar chart */}
          <motion.div
            {...enter(0.9)}
            className="rounded-xl border border-paper-ink/8 bg-paper-ink/[0.03] p-3"
          >
            <p className="text-[0.65rem] font-medium text-muted">Weekly builds</p>
            <div className="mt-3 flex h-14 items-end gap-1.5">
              {bars.map((height, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-sm bg-[linear-gradient(to_top,var(--color-brand-blue),var(--color-brand-violet))]"
                  // Height is set in style so each bar reserves its space up
                  // front; only scaleY animates, keeping this off the main thread.
                  style={{ height: `${height}%`, transformOrigin: "bottom" }}
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { scaleY: 0, opacity: 0 },
                        animate: { scaleY: 1, opacity: 1 },
                        transition: {
                          duration: 0.5,
                          delay: 1.05 + i * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      })}
                />
              ))}
            </div>
          </motion.div>

          {/* Service list */}
          <motion.div
            {...enter(1)}
            className="rounded-xl border border-paper-ink/8 bg-paper-ink/[0.03] p-3"
          >
            <p className="text-[0.65rem] font-medium text-muted">Services</p>
            <ul className="mt-2.5 space-y-2">
              {rows.map((row) => (
                <li key={row.name} className="flex items-center gap-2">
                  <Database className="size-3 text-subtle" />
                  <span className="font-mono text-[0.6rem] text-muted">{row.name}</span>
                  <span className="ml-auto flex items-center gap-1">
                    <span className={cn("size-1.5 rounded-full", row.tint)} />
                    <span className="text-[0.55rem] text-subtle">{row.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
