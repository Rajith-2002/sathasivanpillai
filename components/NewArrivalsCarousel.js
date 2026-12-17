"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { ScrollReveal, EASE_PREMIUM } from "@/components/MotionPrimitives";

const filterTabs = ["All", "Women", "Men", "Kids"];

export default function NewArrivalsCarousel({ products = [] }) {
  const [activeTab, setActiveTab] = useState("All");
  const scrollRef = useRef(null);

  const filtered = useMemo(() => {
    const newItems = products.filter((p) => p.newArrival);
    if (activeTab === "All") return newItems;
    return newItems.filter((p) => p.category === activeTab);
  }, [products, activeTab]);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left:
        direction === "left"
          ? -Math.max(300, width * 0.75)
          : Math.max(300, width * 0.75),
      behavior: "smooth",
    });
  };

  return (
    <section className="section-pad bg-white border-y border-[#E8DFD5]">
      <div className="site-container">
        {/* Header + Controls */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                Freshly Curated
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] leading-tight">
                New arrivals this week.
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
              {/* Animated Category Filter Pills */}
              <div className="flex items-center gap-1 bg-[#F1E9DC] p-1 rounded-full border border-[#E8DFD5]">
                {filterTabs.map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab);
                        if (scrollRef.current) {
                          scrollRef.current.scrollTo({
                            left: 0,
                            behavior: "smooth",
                          });
                        }
                      }}
                      className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                        active
                          ? "text-[#FAF5EC]"
                          : "text-[#171B32] hover:text-[#85283F]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="new-arrivals-tab-pill"
                          transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                          className="absolute inset-0 rounded-full bg-[#101B50] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              {/* Carousel Arrows */}
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByAmount("left")}
                  aria-label="Scroll new arrivals left"
                  className="w-10 h-10 rounded-full border border-[#E8DFD5] bg-[#FAF5EC] text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByAmount("right")}
                  aria-label="Scroll new arrivals right"
                  className="w-10 h-10 rounded-full border border-[#E8DFD5] bg-[#FAF5EC] text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <Link
                href="/new-in"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#101B50]/25 bg-white px-5 py-2 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Horizontal Carousel */}
        <motion.div
          key={activeTab}
          ref={scrollRef}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05 },
            },
          }}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: EASE_PREMIUM },
                },
              }}
              className="snap-start shrink-0 w-[265px] sm:w-[300px] lg:w-[315px] xl:w-[335px]"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
