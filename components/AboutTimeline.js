"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ScrollReveal, EASE_PREMIUM } from "@/components/MotionPrimitives";

const milestones = [
  {
    step: "01",
    title: "All Under One Family Roof",
    description:
      "Designed so grandparents, parents, youth, and young children can shop together comfortably in a single Kuzhithurai visit without hopping from store to store.",
  },
  {
    step: "02",
    title: "South Indian Weaves & Everyday Wear",
    description:
      "Combining Kanchipuram silks, cotton sarees, and kasavu veshtis with tailored formal shirts, casuals, everyday kurtis, and durable school uniforms.",
  },
  {
    step: "03",
    title: "Dedicated Wedding & Festive Styling",
    description:
      "Curated bridal sarees, groom silk veshti & shirt ensembles, and coordinated family looks prepared with personal assistance for every celebration.",
  },
  {
    step: "04",
    title: "Easy Pre-Visit WhatsApp Support",
    description:
      "Modern convenience paired with warm showroom hospitality—allowing families to shortlist favourites and check live stock on WhatsApp before stepping in.",
  },
];

export default function AboutTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-8">
      {/* Background track line */}
      <div
        aria-hidden="true"
        className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-[#E8DFD5] rounded-full"
      />
      {/* Scroll-progressing Burgundy-to-Gold line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY, transformOrigin: "top" }}
        className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#101B50] via-[#85283F] to-[#C7A56B] rounded-full"
      />

      {milestones.map((item, idx) => (
        <ScrollReveal
          key={item.step}
          delay={idx * 0.06}
          y={16}
          className="relative"
        >
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="absolute -left-8 sm:-left-11 top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#101B50] border border-[#C7A56B]/60 text-[#FAF5EC] text-[10px] font-bold flex items-center justify-center shadow-sm ring-4 ring-[#FAF5EC]"
          >
            {item.step}
          </motion.span>

          <div className="rounded-2xl border border-[#E8DFD5] bg-white p-5 sm:p-6 hover:border-[#C7A56B] hover:shadow-md transition-all duration-250">
            <h3 className="font-serif-display text-xl font-bold text-[#101B50] mb-1.5">
              {item.title}
            </h3>
            <p className="text-sm text-[#777584] leading-relaxed">
              {item.description}
            </p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
