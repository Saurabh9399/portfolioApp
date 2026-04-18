"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { Ref } from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glowOnHover?: boolean;
  onClick?: () => void;
  ref?: Ref<HTMLDivElement>;
}

export default function Card({
  children,
  className,
  hover = false,
  glowOnHover = false,
  onClick,
  ref,
}: CardProps) {
  const baseClasses = cn(
    "rounded-xl border border-[var(--border)] bg-[var(--surface-raised)]",
    "transition-all duration-300",
    hover &&
      "hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] cursor-pointer",
    glowOnHover && "hover:shadow-[0_0_30px_var(--accent-glow)]",
    className
  );

  if (hover || onClick) {
    return (
      <motion.div
        ref={ref}
        className={baseClasses}
        onClick={onClick}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div ref={ref} className={baseClasses}>
      {children}
    </div>
  );
}
