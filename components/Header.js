"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, ArrowRight, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useWishlist } from "@/hooks/useWishlist";
import AnnouncementBar from "@/components/AnnouncementBar";
import MobileMenu from "@/components/MobileMenu";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useWishlist();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 w-full bg-[#FAF5EC]/95 backdrop-blur-md border-b border-[#E8DFD5] shadow-[0_4px_20px_-8px_rgba(16,27,80,0.08)]">
        <div className="site-container h-[84px] sm:h-[94px] lg:h-[100px] flex items-center justify-between gap-4">
          {/* LEFT: Official RM Sathasivan Pillai Transparent Logo (bigger size, no white box) */}
          <Link
            href="/"
            className="flex items-center shrink-0 group focus:outline-none py-1"
            aria-label="RM Sathasivan Pillai Home"
          >
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              priority
              className="h-[64px] sm:h-[76px] lg:h-[84px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* CENTRE: Desktop Navigation (Deep Blue text + Burgundy hover/active) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-3.5 py-2 text-[15px] font-semibold rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[#85283F]"
                      : "text-[#101B50] hover:text-[#85283F]"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>

                  {/* Hover subtle warm tint */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#85283F]/6 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />

                  {/* Animated hover underline (when not active) */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-[#85283F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  )}

                  {/* Active menu indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-full bg-[#85283F]/8 border border-[#85283F]/20"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-[#85283F]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Wishlist + Visit Us CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/wishlist"
              aria-label={`Wishlist (${count} saved items)`}
              className="group relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8DFD5] bg-white text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Heart
                className={`w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110 ${
                  count > 0 ? "fill-[#85283F] text-[#85283F]" : ""
                }`}
              />
              <AnimatePresence mode="popLayout">
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-[#FAF5EC] bg-[#85283F] shadow-xs"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link
              href="/visit-us"
              className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-5 py-2.5 text-[14px] font-semibold text-white border border-[#C7A56B]/30 shadow-[0_6px_18px_-4px_rgba(16,27,80,0.35)] hover:shadow-[0_12px_26px_-4px_rgba(23,60,197,0.42)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <span>Visit Us</span>
              <ArrowRight className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8DFD5] bg-white text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors duration-200 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        wishlistCount={count}
      />
    </>
  );
}
