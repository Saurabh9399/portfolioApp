"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { siteData } from "@/lib/data";
import { IconLinkedIn, IconGitHub, IconArrowRight } from "@/lib/icons";
import Container from "@/components/ui/Container";

const { meta } = siteData;

const roles = [
  "React & Next.js Engineer",
  "AI-Augmented Developer",
  "Frontend Architect",
  "Core Web Vitals Expert",
  "UI Performance Specialist",
];

function TypingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Immediately show the first role without animation when reduced motion is on
    if (reducedMotion) {
      setDisplayed(roles[0]);
      return;
    }

    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 28);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, reducedMotion]);

  return (
    <span className="inline-flex items-center gap-1 font-heading">
      <span className="text-gradient-accent">{displayed}</span>
      {!reducedMotion && (
        <span
          className="inline-block w-0.5 h-[1em] ml-0.5 rounded-full animate-blink"
          style={{ background: "var(--accent)", verticalAlign: "text-bottom" }}
        />
      )}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 60]);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* ── Animated mesh gradient background ── */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Base dark */}
        <div className="absolute inset-0 bg-[var(--background)]" />

        {/* Grid overlay */}
        <div className="absolute inset-0 grid-pattern opacity-100" />

        {/* Radial top glow */}
        <div
          className="absolute inset-x-0 top-0 h-[60vh] opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -5%, rgba(99,102,241,0.22) 0%, transparent 70%)",
          }}
        />

        {/* Floating orbs */}
        <div
          className="absolute orb-1 rounded-full blur-3xl"
          style={{
            width: "clamp(300px, 40vw, 600px)",
            height: "clamp(300px, 40vw, 600px)",
            top: "10%",
            left: "55%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute orb-2 rounded-full blur-3xl"
          style={{
            width: "clamp(200px, 30vw, 450px)",
            height: "clamp(200px, 30vw, 450px)",
            bottom: "15%",
            left: "5%",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute orb-3 rounded-full blur-3xl"
          style={{
            width: "clamp(150px, 20vw, 300px)",
            height: "clamp(150px, 20vw, 300px)",
            top: "40%",
            right: "15%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Vignette at bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, var(--background) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 w-full"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        <Container className="py-24 sm:py-28 md:py-40">
          <motion.div
            className="max-w-4xl"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >

            {/* Status badge */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] glass px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                </span>
                <span className="text-sm font-medium text-[var(--foreground-soft)]">
                  Open to new opportunities
                </span>
                <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-hover)]" />
                <span className="hidden sm:inline-block text-xs text-[var(--muted)] font-medium">
                  Pune, India
                </span>
              </div>
            </motion.div>

            {/* Main headline */}
            <motion.div variants={itemVariants} className="mb-4">
              <h1
                className="font-heading leading-[1.08] tracking-tight text-balance"
              >
                <span className="block text-[var(--foreground)]">
                  Shipping Enterprise
                </span>
                <span className="block text-gradient">
                  React Apps Faster,
                </span>
                <span className="block text-[var(--foreground)]">
                  With AI.
                </span>
              </h1>
            </motion.div>

            {/* Rotating role */}
            <motion.div variants={itemVariants} className="mb-6 text-xl md:text-2xl min-h-[2rem]">
              <TypingRole />
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mb-10 max-w-xl text-base md:text-lg leading-relaxed text-[var(--muted)]"
            >
              4+ years building production React & Next.js products — from
              healthcare platforms to Fortune 500 GRC tools.
              <span className="text-[var(--foreground-soft)]">
                {" "}Now with MCP + AI tooling that accelerates delivery.
              </span>
            </motion.p>

            {/* CTA row — on mobile: primary full width, secondary full width, socials inline */}
            <motion.div
              variants={itemVariants}
              className="mb-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                href="#projects"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white overflow-hidden btn-primary"
                style={{ background: "var(--gradient-primary)" }}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10">View My Work</span>
                <motion.span
                  className="relative z-10"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <IconArrowRight size={16} />
                </motion.span>
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                  style={{ background: "var(--gradient-primary)" }} />
              </motion.a>

              <motion.a
                href={`mailto:${meta.email}`}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[var(--border-hover)] glass px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>

              {/* Social icons — stay side by side on all screens */}
              <div className="flex items-center gap-3">
                <motion.a
                  href={meta.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hover)] glass text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-hover)] transition-colors"
                  aria-label="LinkedIn Profile"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconLinkedIn size={18} />
                </motion.a>
                <motion.a
                  href={meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hover)] glass text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-hover)] transition-colors"
                  aria-label="GitHub Profile"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconGitHub size={18} />
                </motion.a>
              </div>
            </motion.div>

            {/* Tech stack row */}
            <motion.div variants={itemVariants}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[var(--muted)] font-medium mr-1">Stack:</span>
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "GraphQL",
                  "Socket.IO",
                  "MCP",
                  "Tailwind",
                  "Docker",
                ].map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </motion.div>

      {/* Scroll cue — hidden on mobile (overlaps content on short screens) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-widest text-[var(--muted)] font-medium">
          Scroll
        </span>
        <div className="animate-scroll h-8 w-0.5 rounded-full bg-[var(--muted-soft)]" />
      </motion.div>
    </section>
  );
}
