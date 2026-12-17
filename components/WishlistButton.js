"use client";

import { useState } from "react";
import { Heart, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistButton({
  productId,
  variant = "icon",
  className = "",
  labelAdd = "Add to Wishlist",
  labelSaved = "Saved in Wishlist",
}) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [animating, setAnimating] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const saved = isInWishlist(productId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(productId);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 380);
    if (added) {
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 1400);
    }
  };

  if (variant === "button") {
    return (
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleClick}
        aria-pressed={saved}
        className={`relative inline-flex items-center justify-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
          saved
            ? "border-[#85283F] bg-[#85283F]/8 text-[#85283F] shadow-[0_6px_18px_-6px_rgba(133,40,63,0.28)]"
            : "border-[#101B50]/25 bg-white text-[#101B50] hover:border-[#85283F] hover:text-[#85283F]"
        } ${className}`}
      >
        <motion.span
          animate={animating ? { scale: [1, 1.35, 0.92, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          className="inline-flex"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              saved ? "fill-[#85283F] text-[#85283F]" : "text-[#85283F]"
            }`}
          />
        </motion.span>
        <span>{saved ? labelSaved : labelAdd}</span>
      </motion.button>
    );
  }

  return (
    <div className="relative inline-flex items-center">
      <AnimatePresence>
        {justSaved && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute right-11 whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-[#101B50] text-[#FAF5EC] text-[10px] font-bold px-2.5 py-1 shadow-md border border-[#C7A56B]/30"
          >
            <Check className="w-3 h-3 text-[#C7A56B]" />
            Saved
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={saved}
        className={`inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border shadow-sm transition-colors duration-200 cursor-pointer ${
          saved
            ? "border-[#85283F]/50"
            : "border-[#E8DFD5] hover:border-[#85283F]"
        } ${className}`}
      >
        <motion.span
          animate={animating ? { scale: [1, 1.38, 0.9, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          className="inline-flex"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              saved
                ? "fill-[#85283F] text-[#85283F]"
                : "text-[#101B50] hover:text-[#85283F]"
            }`}
          />
        </motion.span>
      </motion.button>
    </div>
  );
}
