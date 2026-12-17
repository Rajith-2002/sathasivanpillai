"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}
