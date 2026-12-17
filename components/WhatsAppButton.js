"use client";

import { motion } from "framer-motion";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export function WhatsAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .438-.078.672.516.25.594.844 2.063.922 2.219.078.156.125.344.016.547-.094.203-.156.328-.313.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.016 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.75.828 2.047.969.297.156.5.219.578.344.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const url = getWhatsAppUrl(
    "Hello RM Sathasivan Pillai, I would like to enquire about your clothing collections at your Kuzhithurai showroom."
  );

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RM Sathasivan Pillai on WhatsApp"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: EASE_PREMIUM }}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-4px_rgba(37,211,102,0.5)] hover:shadow-[0_16px_36px_-4px_rgba(37,211,102,0.72)] transition-shadow duration-200 p-3.5 sm:px-4 sm:py-3"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
      <span className="hidden md:inline text-sm font-semibold tracking-tight pr-0.5">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
