"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function FaqAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border bg-white transition-all duration-250 ${
              isOpen
                ? "border-[#85283F]/60 shadow-[0_12px_30px_-10px_rgba(133,40,63,0.14)]"
                : "border-[#E8DFD5] hover:border-[#C7A56B]"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group"
            >
              <span
                className={`text-base sm:text-lg font-bold transition-colors duration-200 ${
                  isOpen
                    ? "text-[#85283F]"
                    : "text-[#101B50] group-hover:text-[#85283F]"
                }`}
              >
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? "bg-[#85283F] text-[#FAF5EC]"
                    : "bg-[#F1E9DC] text-[#101B50] group-hover:bg-[#85283F]/10 group-hover:text-[#85283F]"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="faq-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                  className="overflow-hidden"
                >
                  <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#777584] leading-relaxed border-t border-[#E8DFD5]/70 pt-3">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
