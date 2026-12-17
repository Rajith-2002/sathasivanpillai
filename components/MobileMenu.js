"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ArrowRight, Heart, HelpCircle, MapPin, Clock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

const navListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const navItemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: EASE_PREMIUM },
  },
};

export default function MobileMenu({ isOpen, onClose, wishlistCount }) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-[#101B50]/45 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Slide-in Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: EASE_PREMIUM }}
            aria-label="Mobile Navigation"
            className="absolute top-0 right-0 h-full w-full max-w-[340px] bg-[#FAF5EC] shadow-2xl flex flex-col justify-between border-l border-[#E8DFD5]"
          >
            <div>
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8DFD5] bg-white">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center gap-3"
                >
                  <Image
                    src={siteConfig.logo.src}
                    alt={siteConfig.logo.alt}
                    width={siteConfig.logo.width}
                    height={siteConfig.logo.height}
                    className="h-14 w-auto object-contain shrink-0"
                  />
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#777584]">
                    Family Showroom
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full border border-[#E8DFD5] text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Staggered Navigation Links */}
              <motion.nav
                initial="hidden"
                animate="visible"
                variants={navListVariants}
                className="px-4 py-5 space-y-1 overflow-y-auto max-h-[calc(100vh-240px)]"
              >
                {siteConfig.navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <motion.div key={link.href} variants={navItemVariants}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={`group flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold transition-all duration-200 ${
                          active
                            ? "bg-[#85283F]/10 text-[#85283F]"
                            : "text-[#101B50] hover:bg-white hover:text-[#85283F]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-50 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  variants={navItemVariants}
                  className="pt-3 mt-3 border-t border-[#E8DFD5] space-y-1"
                >
                  <Link
                    href="/wishlist"
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold text-[#101B50] hover:bg-white hover:text-[#85283F] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Heart className="w-4 h-4 text-[#85283F]" />
                      Wishlist
                    </span>
                    {wishlistCount > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold text-[#FAF5EC] bg-[#85283F]">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    href="/faq"
                    onClick={onClose}
                    className="group flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold text-[#101B50] hover:bg-white hover:text-[#85283F] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-[#C7A56B]" />
                      Help & FAQ
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-50 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.nav>
            </div>

            {/* Bottom Showroom CTA */}
            <div className="p-5 border-t border-[#E8DFD5] bg-white space-y-3">
              <div className="space-y-1.5 text-xs text-[#777584]">
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C7A56B] shrink-0" />
                  <span>{siteConfig.contact.hours}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C7A56B] shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.addressLine}</span>
                </p>
              </div>
              <Link
                href="/visit-us"
                onClick={onClose}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all"
              >
                <span>Visit Us</span>
                <ArrowRight className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
