"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface VideoLightboxProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

/**
 * Video thumbnail that opens the video in a pop-up player.
 *
 * The page only ever loads the poster image. The <video> element is created
 * when the pop-up opens, so the (multi-megabyte) file downloads only for
 * visitors who actually press play.
 */
export function VideoLightbox({ src, poster, title, className }: VideoLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          className={cn(
            "group/video relative block aspect-video w-full overflow-hidden rounded-2xl bg-paper-ink text-left shadow-[0_24px_60px_-30px_rgba(16,24,64,0.55)] ring-1 ring-paper-ink/8",
            className,
          )}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover/video:scale-[1.03]"
          />
          {/* Soft fade so the label stays readable */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,34,0)_45%,rgba(10,15,34,0.65)_100%)] transition-opacity duration-300 group-hover/video:opacity-90"
          />

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
            <span className="size-1.5 rounded-full bg-red-500" aria-hidden="true" />
            Demo video
          </span>

          {/* Play button */}
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
            <span className="relative grid size-16 place-items-center rounded-full bg-white text-brand-blue shadow-[0_12px_30px_-8px_rgba(16,24,64,0.6)] transition-transform duration-300 group-hover/video:scale-110 sm:size-20">
              <Play className="ml-1 size-7 fill-current sm:size-8" />
            </span>
          </span>

          <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-white">
            <span className="shrink-0 text-sm font-semibold sm:text-base">Watch the demo</span>
            <span className="hidden truncate text-xs text-white/75 sm:block">{title}</span>
          </span>
        </button>
      </DialogTrigger>

      <DialogContent aria-describedby={undefined} className="max-w-5xl border-white/10 bg-black p-0">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="block aspect-video w-full bg-black"
        >
          Your browser does not support embedded video.{" "}
          <a href={src} className="underline">
            Download the video
          </a>
          .
        </video>
      </DialogContent>
    </Dialog>
  );
}
