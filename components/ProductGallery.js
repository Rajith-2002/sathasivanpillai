"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import WishlistButton from "@/components/WishlistButton";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function ProductGallery({
  images = [],
  activeImage,
  onSelectImage,
  productName,
  productId,
  badge,
}) {
  const uniqueImages = Array.from(new Set(images.filter(Boolean)));
  const currentSrc = activeImage || uniqueImages[0];

  return (
    <div className="flex flex-col md:flex-row gap-3.5 sm:gap-5">
      {/* Desktop Vertical Thumbnails on Left */}
      {uniqueImages.length > 1 && (
        <div className="hidden md:flex flex-col gap-3 w-20 lg:w-24 shrink-0">
          {uniqueImages.map((img, idx) => {
            const isSelected = currentSrc === img;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => onSelectImage(img)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                className={`relative aspect-[3/4] w-full rounded-xl overflow-hidden transition-opacity duration-200 cursor-pointer bg-[#F1E9DC] ${
                  isSelected
                    ? "opacity-100 shadow-sm"
                    : "border border-[#E8DFD5] opacity-75 hover:opacity-100 hover:border-[#C7A56B]"
                }`}
              >
                <Image
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                  sizes="96px"
                />
                {isSelected && (
                  <motion.span
                    layoutId="gallery-thumb-ring-desktop"
                    transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                    className="absolute inset-0 rounded-xl border-2 border-[#85283F] ring-2 ring-[#85283F]/20 pointer-events-none"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Product Image with Light Beige / Cream Backdrop */}
      <div className="group relative flex-1 aspect-[3/4] w-full rounded-3xl overflow-hidden border border-[#E8DFD5] bg-[#F1E9DC] shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSrc}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            className="absolute inset-0"
          >
            <Image
              src={currentSrc}
              alt={productName}
              fill
              priority
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </motion.div>
        </AnimatePresence>

        {badge && (
          <motion.span
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className={`absolute top-4 left-4 z-10 inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
              badge === "New"
                ? "bg-[#101B50] text-[#FAF5EC]"
                : "bg-[#85283F] text-[#FAF5EC]"
            }`}
          >
            {badge}
          </motion.span>
        )}

        <div className="absolute top-4 right-4 z-10">
          <WishlistButton productId={productId} />
        </div>
      </div>

      {/* Mobile Horizontal Thumbnails Below Main Image */}
      {uniqueImages.length > 1 && (
        <div className="flex md:hidden gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {uniqueImages.map((img, idx) => {
            const isSelected = currentSrc === img;
            return (
              <button
                key={`mob-${img}-${idx}`}
                type="button"
                onClick={() => onSelectImage(img)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                className={`relative aspect-[3/4] w-18 shrink-0 rounded-xl overflow-hidden transition-opacity cursor-pointer bg-[#F1E9DC] ${
                  isSelected
                    ? "opacity-100"
                    : "border border-[#E8DFD5] opacity-80"
                }`}
              >
                <Image
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                  sizes="72px"
                />
                {isSelected && (
                  <motion.span
                    layoutId="gallery-thumb-ring-mobile"
                    transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                    className="absolute inset-0 rounded-xl border-2 border-[#85283F] ring-2 ring-[#85283F]/20 pointer-events-none"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
