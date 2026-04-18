"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

const { meta, brand } = siteData;

/* ── Animated counter ── */
function Counter({
  value,
  suffix = "",
  duration = 1.5,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toString());
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (inView) motionValue.set(value);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 4, suffix: "+", label: "Years Experience", description: "Production frontend engineering" },
  { value: 3, suffix: "", label: "Industry Domains", description: "Healthcare · Risk Mgmt · SaaS" },
  { value: 2, suffix: "", label: "Enterprise Platforms", description: "Healthcare + GRC at scale" },
  { value: 15, suffix: "+", label: "Technologies", description: "End-to-end frontend stack" },
];

const strengthCards = [
  {
    icon: "🤖",
    label: "AI-Augmented",
    description: "MCP workflows & LLM tooling in daily engineering",
    accent: "from-indigo-500/10 to-violet-500/10",
    border: "border-indigo-500/20 hover:border-indigo-500/40",
    badge: "2026 Differentiator",
  },
  {
    icon: "⚡",
    label: "Performance-First",
    description: "Core Web Vitals + WCAG 2.1 AA on every delivery",
    accent: "from-blue-500/10 to-cyan-500/10",
    border: "border-blue-500/20 hover:border-blue-500/40",
    badge: "LCP · CLS · FID",
  },
  {
    icon: "🏗",
    label: "Enterprise Scale",
    description: "Bulk-edit UIs handling thousands of records",
    accent: "from-violet-500/10 to-purple-500/10",
    border: "border-violet-500/20 hover:border-violet-500/40",
    badge: "MetricStream · VWO",
  },
  {
    icon: "🔄",
    label: "Real-Time Systems",
    description: "WebSockets, Socket.IO, FCM across 3 products",
    accent: "from-emerald-500/10 to-teal-500/10",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    badge: "Live apps",
  },
];

export default function About() {
  return (
    <section id="about" aria-label="About me" className="section-padding relative">
      {/* Subtle left glow */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container>
        {/* ── Section header ── */}
        <AnimateIn className="mb-16 text-center">
          <span
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            About Me
          </span>
          <h2
            className="mt-4 mb-4"
            style={{ fontFamily: "var(--font-sora, system-ui)" }}
          >
            Velocity through{" "}
            <span className="text-gradient-accent">AI engineering</span>
          </h2>
          <p className="mx-auto max-w-2xl text-[var(--muted)] text-base md:text-lg leading-relaxed">
            {brand.summary}
          </p>
        </AnimateIn>

        {/* ── Stats row ── */}
        <AnimateIn delay={0.1} className="mb-16">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5 text-center hover:border-[var(--border-accent)] transition-all duration-300"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 70%)" }}
                />
                <div
                  className="mb-1 text-3xl font-bold md:text-4xl"
                  style={{
                    fontFamily: "var(--font-sora, system-ui)",
                    background: "var(--gradient-text)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm font-semibold text-[var(--foreground)] mb-0.5">
                  {s.label}
                </div>
                <div className="text-xs text-[var(--muted)]">{s.description}</div>
              </motion.div>
            ))}
          </div>
        </AnimateIn>

        {/* ── Strength cards ── */}
        <div className="mb-16">
          <AnimateIn className="mb-6">
            <h3
              className="text-center text-[var(--muted)] text-sm font-semibold uppercase tracking-widest"
            >
              Core Strengths
            </h3>
          </AnimateIn>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strengthCards.map((card, i) => (
              <AnimateIn key={card.label} delay={0.07 * i}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`relative h-full overflow-hidden rounded-2xl border bg-gradient-to-br ${card.accent} ${card.border} p-5 transition-colors duration-300`}
                >
                  {/* Badge */}
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1">
                    <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {card.badge}
                    </span>
                  </div>

                  <div className="mb-3 text-3xl" aria-hidden="true">{card.icon}</div>
                  <h4
                    className="mb-2 font-bold text-[var(--foreground)]"
                    style={{ fontFamily: "var(--font-sora, system-ui)" }}
                  >
                    {card.label}
                  </h4>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>

        {/* ── Bio + social ── */}
        <AnimateIn>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <p className="text-[var(--muted)] leading-relaxed mb-4">
                I started my career at{" "}
                <span className="text-[var(--foreground-soft)] font-semibold">Wingify</span>
                {" "}(VWO) contributing to a product used by 10,000+ businesses, then grew
                through healthcare platforms, geospatial apps, and enterprise SaaS — each
                role expanding my ability to{" "}
                <span className="text-[var(--foreground-soft)] font-semibold">
                  own complete frontend surface areas
                </span>
                {" "}rather than just implement tickets.
              </p>
              <p className="text-[var(--muted)] leading-relaxed">
                Today at Coditas I engineer Risk Management modules for MetricStream
                while integrating AI tooling (Cursor IDE, MCP server workflows) that{" "}
                <span className="text-[var(--foreground-soft)] font-semibold">
                  measurably accelerates delivery
                </span>
                {" "}— a capability most frontend engineers don&apos;t yet have.
              </p>
            </div>

            {/* Social + resume links */}
            <div className="flex flex-col gap-3 min-w-[200px]">
              {[
                {
                  label: "LinkedIn",
                  href: meta.linkedin,
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  label: "GitHub",
                  href: meta.github,
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  ),
                },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-hover)] transition-all duration-200"
                >
                  {link.icon}
                  {link.label}
                  <svg className="ml-auto" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M1 11L11 1M7 1h4v4" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
