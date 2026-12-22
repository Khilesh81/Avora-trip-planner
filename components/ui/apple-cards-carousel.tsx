
"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconX,
} from "@tabler/icons-react";

import { AnimatePresence, motion } from "motion/react";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/use-outside-click";

// Types
interface CarouselProps {
  items: React.ReactNode[];
  initialScroll?: number;
}

interface CarouselCardData {
  src: string;
  title: string;
  category: string;
  content: React.ReactNode;
}

interface CardProps {
  card: CarouselCardData;
  index: number;
  layout?: boolean;
}

interface CarouselContextType {
  onCardClose: (index: number) => void;
  currentIndex: number;
}

// Context
export const CarouselContext =
  createContext<CarouselContextType>({
    onCardClose: () => {},
    currentIndex: 0,
  });

// Carousel Component
export const Carousel = ({
  items,
  initialScroll = 0,
}: CarouselProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const checkScrollability = useCallback(() => {
    const element = carouselRef.current;

    if (!element) return;

    const { scrollLeft, scrollWidth, clientWidth } = element;

    setCanScrollLeft(scrollLeft > 1);

    setCanScrollRight(
      scrollLeft < scrollWidth - clientWidth - 1
    );
  }, []);

  useEffect(() => {
    const element = carouselRef.current;

    if (!element) return;

    element.scrollLeft = initialScroll;

    const frame = requestAnimationFrame(checkScrollability);

    let observer: ResizeObserver | undefined;

    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(checkScrollability);
      observer.observe(element);

      if (element.firstElementChild) {
        observer.observe(element.firstElementChild);
      }
    }

    window.addEventListener("resize", checkScrollability);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", checkScrollability);
    };
  }, [initialScroll, items.length, checkScrollability]);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  const handleCardClose = useCallback((index: number) => {
    const element = carouselRef.current;

    if (!element) return;

    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 224 : 384;
    const gap = 16;

    element.scrollTo({
      left: (cardWidth + gap) * index,
      behavior: "smooth",
    });

    setCurrentIndex(index);
  }, []);

  return (
    <CarouselContext.Provider
      value={{
        onCardClose: handleCardClose,
        currentIndex,
      }}
    >
      <div className="relative w-full">
        {/* Carousel */}
        <div
          ref={carouselRef}
          onScroll={checkScrollability}
          className="flex w-full overflow-x-auto overscroll-x-contain scroll-smooth py-10 md:py-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-row justify-start gap-4 pl-4">
            {items.map((item, index) => (
              <motion.div
                key={`card-${index}`}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                className="shrink-0 rounded-3xl"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="mr-4 flex justify-end gap-2 md:mr-10">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-neutral-800 dark:hover:bg-neutral-700"
          >
            <IconArrowNarrowLeft className="h-6 w-6 text-neutral-600 dark:text-white" />
          </button>

          <button
            type="button"
            aria-label="Scroll right"
            onClick={scrollRight}
            disabled={!canScrollRight}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-neutral-800 dark:hover:bg-neutral-700"
          >
            <IconArrowNarrowRight className="h-6 w-6 text-neutral-600 dark:text-white" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

// Card Component
export const Card = ({
  card,
  index,
  layout = true,
}: CardProps) => {
  const [open, setOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const { onCardClose } = useContext(CarouselContext);

  const handleClose = useCallback(() => {
    setOpen(false);
    onCardClose(index);
  }, [index, onCardClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleClose]);

  useOutsideClick(containerRef, () => {
    if (open) {
      handleClose();
    }
  });

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] overflow-y-auto">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 h-full w-full bg-black/80 backdrop-blur-lg"
            />

            {/* Expanded Card */}
            <motion.div
              ref={containerRef}
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              layoutId={layout ? `card-${card.title}` : undefined}
              className="relative z-[110] mx-auto my-6 min-h-fit w-[calc(100%-24px)] max-w-5xl rounded-3xl bg-white p-4 font-sans dark:bg-neutral-900 md:my-10 md:p-10"
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close card"
                onClick={handleClose}
                className="sticky top-4 z-50 ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black"
              >
                <IconX className="h-5 w-5" />
              </button>

              {/* Category */}
              <motion.p
                layoutId={
                  layout
                    ? `category-${card.title}`
                    : undefined
                }
                className="text-sm font-medium text-neutral-500 dark:text-neutral-400"
              >
                {card.category}
              </motion.p>

              {/* Title */}
              <motion.h2
                layoutId={
                  layout
                    ? `title-${card.title}`
                    : undefined
                }
                className="mt-3 text-2xl font-bold text-neutral-800 dark:text-white md:text-5xl"
              >
                {card.title}
              </motion.h2>

              {/* Content */}
              <div className="py-8 md:py-10">
                {card.content}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Collapsed Card */}
      <motion.button
        type="button"
        layoutId={layout ? `card-${card.title}` : undefined}
        onClick={() => setOpen(true)}
        aria-label={`Explore ${card.category}`}
        className="group relative flex h-80 w-56 shrink-0 flex-col items-start justify-start overflow-hidden rounded-3xl bg-neutral-200 text-left md:h-[40rem] md:w-96 dark:bg-neutral-900"
      >
        {/* Gradient */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/60 via-black/10 to-transparent" />

        {/* Text */}
        <div className="relative z-30 p-6 md:p-8">
          <motion.p
            layoutId={
              layout
                ? `category-${card.title}`
                : undefined
            }
            className="text-sm font-medium text-white md:text-base"
          >
            {card.category}
          </motion.p>

          <motion.h3
            layoutId={
              layout
                ? `title-${card.title}`
                : undefined
            }
            className="mt-2 max-w-xs text-xl font-bold text-white md:text-3xl"
          >
            {card.title}
          </motion.h3>
        </div>

        {/* Background Image */}
        <BlurImage
          src={card.src}
          alt={card.category}
          fill
          sizes="(max-width: 768px) 224px, 384px"
          className="absolute inset-0 z-10 object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </motion.button>
    </>
  );
};

// Blur Image Component
type BlurImageProps = ImageProps;

export const BlurImage = ({
  className,
  alt,
  onLoad,
  onError,
  ...props
}: BlurImageProps) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Image
      {...props}
      alt={alt || "Beautiful destination"}
      onLoad={(event) => {
        setIsLoading(false);
        onLoad?.(event);
      }}
      onError={(event) => {
        setIsLoading(false);
        onError?.(event);
      }}
      className={cn(
        "h-full w-full object-cover transition duration-500",
        isLoading ? "scale-105 blur-sm" : "scale-100 blur-0",
        className
      )}
    />
  );
};
