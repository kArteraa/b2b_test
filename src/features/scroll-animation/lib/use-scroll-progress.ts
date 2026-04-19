"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";

interface ScrollProgressResult {
  ref: React.RefObject<HTMLElement | null>;
  scrollYProgress: MotionValue<number>;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
}

export function useScrollProgress(): ScrollProgressResult {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return { ref, scrollYProgress, opacity, y };
}
