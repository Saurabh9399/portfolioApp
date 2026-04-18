"use client";

import { motion, useInView } from "framer-motion";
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

  const offsetMap = {
    up:    { y: 28, x: 0 },
    down:  { y: -28, x: 0 },
    left:  { y: 0, x: 28 },
    right: { y: 0, x: -28 },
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
        direction === "none"
          ? { duration, delay, ease: "easeOut" }
          : { ...spring, delay }
      }
    >
      {children}
    </motion.div>
  );
}
