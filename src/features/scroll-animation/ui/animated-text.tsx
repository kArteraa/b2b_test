"use client";

import { motion } from "motion/react";
import { cn } from "@/shared/lib";

type Direction = "left" | "right" | "bottom";

interface AnimatedTextProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}

const directionMap: Record<Direction, { x: number; y: number }> = {
  left: { x: -80, y: 0 },
  right: { x: 80, y: 0 },
  bottom: { x: 0, y: 60 },
};

export function AnimatedText({
  children,
  direction = "bottom",
  delay = 0,
  className,
}: AnimatedTextProps) {
  const offset = directionMap[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
