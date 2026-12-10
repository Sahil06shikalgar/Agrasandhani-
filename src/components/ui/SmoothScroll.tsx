"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function SmoothScroll() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1.5px] z-[60] origin-left pointer-events-none bg-fg/30"
      style={{ scaleX: smoothProgress }}
    />
  );
}
