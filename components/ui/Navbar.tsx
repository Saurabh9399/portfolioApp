"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteData } from "@/lib/data";
import { IconMenu } from "@/lib/icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 30);
  });

  // Lock body scroll when the mobile drawer is open + close on Escape.
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        role="banner"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-500",
          scrolled
            ? "glass-strong border-b border-[var(--border)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="#"
            className="group flex items-center gap-2.5"
            aria-label="Saurabh Jirapure — Home"
          >
            <div
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white overflow-hidden"
              style={{ background: "var(--gradient-primary)" }}
            >
              <span className="relative z-10">SJ</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-heading hidden sm:block text-sm font-semibold">
              Saurabh Jirapure
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-4 rounded-full" />
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <motion.a
              href={`mailto:${siteData.meta.email}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white btn-primary",
                "transition-all duration-200"
              )}
              style={{ background: "var(--gradient-primary)" }}
            >
              Hire Me
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 6h8M6 2l4 4-4 4" />
              </svg>
            </motion.a>

            {/* 44×44 tap target — WCAG 2.5.5 */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-raised)] transition-colors -mr-1"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <IconMenu size={22} open={mobileOpen} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Backdrop — tap to close */}
      <motion.div
        initial={false}
        animate={{ opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "auto" : "none" }}
        transition={{ duration: 0.2 }}
        onClick={() => setMobileOpen(false)}
        className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <motion.div
        id="mobile-nav"
        initial={false}
        animate={mobileOpen ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: -8, pointerEvents: "none" }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="fixed top-16 left-0 right-0 z-40 md:hidden glass-strong border-b border-[var(--border)]"
      >
        <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center px-4 text-sm font-medium text-[var(--muted)] rounded-lg hover:text-[var(--foreground)] hover:bg-[var(--surface-raised)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${siteData.meta.email}`}
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex min-h-[48px] items-center justify-center px-4 rounded-xl text-sm font-semibold text-white"
            style={{ background: "var(--gradient-primary)" }}
          >
            Hire Me
          </a>
        </nav>
      </motion.div>
    </>
  );
}
