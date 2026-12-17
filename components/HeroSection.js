"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

const archPanels = [
  {
    src: "/images/hero/hero-women.jpg",
    alt: "South Indian woman wearing a royal blue and gold Kanchipuram silk saree",
    label: "Women · Silk Sarees",
    href: "/women",
    offsetClass: "mt-6 sm:mt-10",
    delay: 0.14,
  },
  {
    src: "/images/hero/hero-men.jpg",
    alt: "South Indian man wearing an ivory shirt and gold-bordered kasavu veshti",
    label: "Men · Shirts & Veshtis",
    href: "/men",
    offsetClass: "mt-0",
    delay: 0.24,
  },
  {
    src: "/images/hero/hero-kids.jpg",
    alt: "Two South Indian children wearing traditional silk pattu pavadai and kurta veshti",
    label: "Kids · Festive Wear",
    href: "/kids",
    offsetClass: "mt-8 sm:mt-14",
    delay: 0.34,
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF5EC] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#C7A56B]/12 blur-3xl animate-float-gentle"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-[#85283F]/6 blur-3xl"
      />

      <div className="relative site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E8DFD5] bg-white px-4 py-1.5 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#C7A56B]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#101B50]">
                Kuzhithurai&apos;s Family Clothing House
              </span>
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
                className="font-serif-display text-4xl sm:text-5xl lg:text-[64px] xl:text-[72px] font-bold leading-[1.06] tracking-[-0.015em] text-[#101B50]"
              >
                Dressed for every{" "}
                <motion.span
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: EASE_PREMIUM }}
                  className="text-[#85283F] italic inline-block"
                >
                  occasion
                </motion.span>
                , every family.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EASE_PREMIUM }}
                className="font-tamil text-base sm:text-lg font-semibold text-[#85283F]"
              >
                குடும்பம் முழுவதற்கும் ஆடைகள்
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_PREMIUM }}
              className="text-[15px] sm:text-[17px] text-[#777584] leading-relaxed max-w-xl"
            >
              Silk sarees and kurtis, crisp shirts and veshtis, bright kidswear
              and complete wedding collections, all under one roof at RM
              Sathasivan Pillai, Kuzhithurai.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#collections"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white border border-[#C7A56B]/30 shadow-[0_10px_24px_-6px_rgba(16,27,80,0.4)] hover:shadow-[0_16px_32px_-6px_rgba(23,60,197,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <Link
                href="/new-in"
                className="group inline-flex items-center gap-2 rounded-full bg-[#85283F] hover:bg-[#6E1F33] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#FAF5EC] shadow-[0_8px_20px_-6px_rgba(133,40,63,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                <span>See What&apos;s New</span>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Three Vertical Arch Image Panels */}
          <div className="lg:col-span-6 relative">
            {/* Decorative dotted grid with gentle float */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-5 -right-4 w-44 h-44 opacity-40 animate-float-gentle"
              style={{
                backgroundImage:
                  "radial-gradient(#C7A56B 1.6px, transparent 1.6px)",
                backgroundSize: "14px 14px",
              }}
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 left-4 w-36 h-36 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(#101B50 1.6px, transparent 1.6px)",
                backgroundSize: "14px 14px",
              }}
            />

            {/* Circular Showroom Badge with slow rotating Soft Gold halo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_PREMIUM }}
              className="hidden sm:flex absolute -top-3 left-4 lg:left-0 z-20 w-24 h-24 rounded-full bg-white border border-[#E8DFD5] shadow-lg flex-col items-center justify-center text-center p-2"
            >
              <span
                aria-hidden="true"
                className="absolute inset-1 rounded-full border border-dashed border-[#C7A56B]/80 animate-spin-slow"
              />
              <span className="relative text-[10px] font-bold uppercase tracking-widest text-[#85283F]">
                Open Daily
              </span>
              <span className="relative font-serif-display text-lg font-bold text-[#101B50] leading-tight">
                9–9
              </span>
              <span className="relative text-[9px] font-semibold text-[#777584] leading-tight">
                Kuzhithurai
              </span>
            </motion.div>

            <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-4 items-start">
              {archPanels.map((panel) => (
                <motion.div
                  key={panel.label}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: panel.delay,
                    ease: EASE_PREMIUM,
                  }}
                  className={panel.offsetClass}
                >
                  <Link href={panel.href} className="group relative block">
                    <div className="relative aspect-[3/5] w-full overflow-hidden hero-arch-panel border-2 border-[#C7A56B]/55 shadow-[0_18px_40px_-14px_rgba(16,27,80,0.24)] group-hover:border-[#C7A56B] group-hover:shadow-[0_24px_48px_-12px_rgba(16,27,80,0.34)] transition-all duration-300 bg-[#F1E9DC]">
                      <Image
                        src={panel.src}
                        alt={panel.alt}
                        fill
                        priority
                        className="object-cover object-top group-hover:scale-106 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 32vw, 220px"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101B50]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                      />
                      <div className="absolute inset-x-2 bottom-3 text-center">
                        <span className="inline-block text-[10px] sm:text-xs font-semibold text-[#FAF5EC] tracking-wide transition-transform duration-300 group-hover:-translate-y-0.5">
                          {panel.label}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
