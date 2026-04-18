"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface AnimateInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  once?: boolean;
  amount?: number | "some" | "all";
}

const spring = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.8,
};

export default function AnimateIn({
  children,
  className,
  delay = 0,
  duration = 0.55,
  direction = "up",
  once = true,
  amount = 0,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-50px", amount });
  const reducedMotion = useReducedMotion();

  // When the user has requested reduced motion, skip translate offsets
  // and only fade in — no movement, instant opacity.
  const offsetMap = {
    up:    { y: reducedMotion ? 0 : 28, x: 0 },
    down:  { y: reducedMotion ? 0 : -28, x: 0 },
    left:  { y: 0, x: reducedMotion ? 0 : 28 },
    right: { y: 0, x: reducedMotion ? 0 : -28 },
    none:  { y: 0, x: 0 },
  };

  const { y: dy, x: dx } = offsetMap[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: dy, x: dx }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0, y: dy, x: dx }
      }
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : direction === "none"
            ? { duration, delay, ease: "easeOut" }
            : { ...spring, delay }
      }
    >
      {children}
    </motion.div>
  );
}
