"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { siteData } from "@/lib/data";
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

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 55);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 28);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <span className="inline-flex items-center gap-1 font-heading" style={{ fontFamily: "var(--font-sora, system-ui)" }}>
      <span className="text-gradient-accent">{displayed}</span>
      <span
        className="inline-block w-0.5 h-[1em] ml-0.5 rounded-full animate-blink"
        style={{ background: "var(--accent)", verticalAlign: "text-bottom" }}
      />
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
        <Container className="py-32 md:py-40">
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
                className="leading-[1.08] tracking-tight"
                style={{ fontFamily: "var(--font-sora, system-ui)" }}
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

            {/* CTA row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 mb-12"
            >
              <motion.a
                href="#projects"
                className="group relative inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white overflow-hidden btn-primary"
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
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </motion.span>
                {/* Glow on hover */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                  style={{ background: "var(--gradient-primary)" }} />
              </motion.a>

              <motion.a
                href={`mailto:${meta.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hover)] glass px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>

              <motion.a
                href={meta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 w-12 rounded-xl border border-[var(--border-hover)] glass text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-hover)] transition-colors"
                aria-label="LinkedIn Profile"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </motion.a>

              <motion.a
                href={meta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 w-12 rounded-xl border border-[var(--border-hover)] glass text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-hover)] transition-colors"
                aria-label="GitHub Profile"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </motion.a>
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

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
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
