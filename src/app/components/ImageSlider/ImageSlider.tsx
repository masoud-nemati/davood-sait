"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ImageSliderProps } from "./imageslaider.type";

export default function ImageSlider({ images }: ImageSliderProps) {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  const prev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  // Automatic slideshow
  useEffect(() => {
    if (images.length <= 1) return;
    console.log("current index:", index);
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={images[index]}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Image
            src={images[index]}
            alt={`Portfolio slide ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Left Arrow */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="
            absolute left-4 md:left-8 top-1/2 -translate-y-1/2
            z-20 w-10 h-10 md:w-12 md:h-12
            rounded-full border border-yellow-500/60
            bg-black/50 backdrop-blur-md
            text-yellow-400 text-xl
            hover:bg-yellow-500 hover:text-black
            hover:scale-110
            transition-all duration-300
          "
        >
          ←
        </button>
      )}

      {/* Right Arrow */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="
            absolute right-4 md:right-8 top-1/2 -translate-y-1/2
            z-20 w-10 h-10 md:w-12 md:h-12
            rounded-full border border-yellow-500/60
            bg-black/50 backdrop-blur-md
            text-yellow-400 text-xl
            hover:bg-yellow-500 hover:text-black
            hover:scale-110
            transition-all duration-300
          "
        >
          →
        </button>
      )}

      {/* Slide Indicators */}
      {images.length > 1 && (
        <div
          className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          z-20 flex items-center gap-3
        "
        >
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => setIndex(i)}
              className={`
                h-1.5 rounded-full transition-all duration-500
                ${index === i
                  ? "w-10 bg-yellow-400"
                  : "w-3 bg-white/50 hover:bg-yellow-300"
                }
              `}
            />
          ))}
        </div>
      )}

      {/* Golden Bottom Line */}
      <div
        className="
        absolute bottom-0 left-0 w-full h-[2px]
        bg-gradient-to-r from-transparent
        via-yellow-500/70 to-transparent
      "
      />
    </div>
  );
}