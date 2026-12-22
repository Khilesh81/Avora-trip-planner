
"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type AnimationStyle =
  | "from-bottom"
  | "from-center"
  | "from-top"
  | "from-left"
  | "from-right"
  | "fade"
  | "top-in-bottom-out"
  | "left-in-right-out";

interface HeroVideoProps {
  animationStyle?: AnimationStyle;
  videoSrc: string;
  thumbnailSrc: string;
  thumbnailAlt?: string;
  className?: string;
}

const animationVariants = {
  "from-bottom": {
    initial: { y: "40px", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "40px", opacity: 0 },
  },
  "from-center": {
    initial: { scale: 0.92, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.92, opacity: 0 },
  },
  "from-top": {
    initial: { y: "-40px", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "-40px", opacity: 0 },
  },
  "from-left": {
    initial: { x: "-40px", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-40px", opacity: 0 },
  },
  "from-right": {
    initial: { x: "40px", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "40px", opacity: 0 },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  "top-in-bottom-out": {
    initial: { y: "-40px", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: "40px", opacity: 0 },
  },
  "left-in-right-out": {
    initial: { x: "-40px", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "40px", opacity: 0 },
  },
};

export function HeroVideoDialog({
  animationStyle = "from-center",
  videoSrc,
  thumbnailSrc,
  thumbnailAlt = "Manikaran travel video",
  className,
}: HeroVideoProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const selectedAnimation = animationVariants[animationStyle];

  // Disable background scrolling and close with Escape
  useEffect(() => {
    if (!isVideoOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVideoOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isVideoOpen]);

  return (
    <>
      {/* Video Thumbnail */}
      <div className={cn("relative w-full", className)}>
        <button
          type="button"
          onClick={() => setIsVideoOpen(true)}
          aria-label="Play Manikaran travel video"
          className="group relative block w-full overflow-hidden rounded-2xl bg-neutral-950 text-left shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
        >
          {/* Thumbnail Image */}
          <img
            src={thumbnailSrc}
            alt={thumbnailAlt}
            className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />

          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 transition-opacity duration-300 group-hover:from-black/75" />

          {/* Top Label */}
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-white shadow-lg backdrop-blur-md sm:left-7 sm:top-7">
            <span className="h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
            DESTINATION FILM
          </div>

          {/* Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
            </div>
          </div>

          {/* Bottom Text */}
          <div className="absolute bottom-6 left-6 right-6 text-left text-white sm:bottom-9 sm:left-9">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white drop-shadow-lg sm:text-sm">
              Himachal Pradesh, India
            </p>

            <h3 className="text-2xl font-bold tracking-tight text-white drop-shadow-2xl sm:text-4xl md:text-5xl">
              Discover Manikaran
            </h3>

            <p className="mt-2 text-sm font-medium text-white drop-shadow-lg sm:text-base">
              A journey worth remembering.
            </p>
          </div>
        </button>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/95 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Manikaran travel video"
          >
            <motion.div
              {...selectedAnimation}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video"
                className="absolute -top-12 right-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-black sm:-top-11"
              >
                <X size={20} />
              </button>

              {/* Video Heading */}
              <div className="mb-3 text-white">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                  Travel Experience
                </p>

                <h3 className="mt-1 text-lg font-semibold sm:text-xl">
                  A Journey Through Manikaran
                </h3>
              </div>

              {/* Video Player */}
              <div className="overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
                <video
                  key={videoSrc}
                  src={videoSrc}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="mx-auto block max-h-[calc(100dvh-130px)] w-full object-contain"
                >
                  Your browser does not support video playback.
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
