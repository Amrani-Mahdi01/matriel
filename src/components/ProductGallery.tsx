"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
};

export default function ProductGallery({
  images,
  alt,
  discount = 0,
}: {
  images: string[];
  alt: string;
  discount?: number;
}) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (target: number, direction: number) => {
      setDir(direction);
      setIndex((target + count) % count);
    },
    [count],
  );

  const prev = useCallback(() => go(index - 1, -1), [go, index]);
  const next = useCallback(() => go(index + 1, 1), [go, index]);

  const multiple = count > 1;

  function onKeyDown(e: React.KeyboardEvent) {
    if (!multiple) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 44) prev();
    else if (delta < -44) next();
    touchStartX.current = null;
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Stage */}
      <div
        className="relative aspect-square w-full overflow-hidden border border-line bg-cloud outline-none focus-visible:ring-2 focus-visible:ring-brand"
        tabIndex={0}
        role="region"
        aria-roledescription="carrousel"
        aria-label={alt}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt={`${alt} — vue ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {discount > 0 && (
          <span className="absolute left-0 top-0 z-10 bg-brand px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
            -{discount}%
          </span>
        )}

        {multiple && (
          <>
            <span className="absolute right-3 top-3 z-10 bg-white/90 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-ink">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              aria-label="Image précédente"
              onClick={prev}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line bg-white/90 text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Image suivante"
              onClick={next}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line bg-white/90 text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {multiple && (
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Voir l'image ${i + 1}`}
              aria-current={i === index}
              className={`relative h-16 w-16 shrink-0 overflow-hidden border bg-cloud transition-colors sm:h-20 sm:w-20 ${
                i === index ? "border-brand" : "border-line hover:border-ink"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              {i !== index && <span className="absolute inset-0 bg-white/30" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
