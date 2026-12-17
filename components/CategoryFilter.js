"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function CategoryFilter({
  categories = [],
  activeCategory,
  onSelect,
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter by category"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat)}
            className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              isActive
                ? "text-[#FAF5EC]"
                : "bg-white text-[#101B50] border border-[#E8DFD5] hover:border-[#85283F] hover:text-[#85283F]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="collection-filter-pill"
                transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                className="absolute inset-0 rounded-full bg-[#101B50] shadow-[0_6px_16px_-4px_rgba(16,27,80,0.35)]"
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
