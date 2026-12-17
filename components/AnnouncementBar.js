"use client";

import { useState, useEffect } from "react";
import { Clock, Sparkles, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

const items = [
  { icon: Clock, text: siteConfig.announcements[0] },
  { icon: Sparkles, text: siteConfig.announcements[1] },
  { icon: MapPin, text: siteConfig.announcements[2] },
];

export default function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const ActiveIcon = items[activeIndex].icon;

  return (
    <div className="relative w-full bg-[#101B50] text-white overflow-hidden border-b border-[#C7A56B]/30 shadow-[0_2px_14px_-2px_rgba(16,27,80,0.3)]">
      {/* Subtle decorative radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(23,60,197,0.35),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(199,165,107,0.16),transparent_48%)]"
      />

      {/* Gentle occasional shine sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C7A56B]/20 to-transparent animate-shine-sweep"
      />

      {/* Desktop 3-column announcement bar (56–60px height) */}
      <div className="relative z-10 hidden lg:flex items-center justify-between site-container min-h-[58px] py-2.5 gap-6 text-[14px] xl:text-[14.5px] font-medium tracking-[0.015em]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C7A56B]/15 border border-[#C7A56B]/35 text-[#C7A56B] shrink-0">
            <Clock className="w-4 h-4" />
          </span>
          <span className="text-[#FAF5EC] font-medium whitespace-nowrap">
            {siteConfig.announcements[0]}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="h-4 w-px bg-[#C7A56B]/30 shrink-0"
        />

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C7A56B]/15 border border-[#C7A56B]/35 text-[#C7A56B] shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="text-white font-semibold tracking-wide text-center">
            {siteConfig.announcements[1]}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="h-4 w-px bg-[#C7A56B]/30 shrink-0"
        />

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C7A56B]/15 border border-[#C7A56B]/35 text-[#C7A56B] shrink-0">
            <MapPin className="w-4 h-4" />
          </span>
          <span className="text-[#FAF5EC] font-medium whitespace-nowrap">
            {siteConfig.announcements[2]}
          </span>
        </div>
      </div>

      {/* Mobile / Tablet responsive rotating announcement bar (~52px) */}
      <div className="relative z-10 flex lg:hidden items-center justify-between gap-3 px-4 min-h-[52px] py-2">
        <div className="flex-1 min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              className="flex items-center justify-center gap-2.5 min-w-0"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C7A56B]/15 border border-[#C7A56B]/35 text-[#C7A56B] shrink-0">
                <ActiveIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-[13px] font-medium text-[#FAF5EC] truncate">
                {items[activeIndex].text}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          className="flex items-center gap-1 shrink-0"
          aria-hidden="true"
        >
          {items.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-4 bg-[#C7A56B]" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
