"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { siteData } from "@/lib/data";
import { IconLinkedIn, IconGitHub, IconExternalLink } from "@/lib/icons";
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

  // Trigger counter only inside an effect — never during render
  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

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
        <AnimateIn className="mb-10 md:mb-16 text-center">
          <span
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            About Me
          </span>
          <h2 className="font-heading mt-4 mb-4 text-balance">
            Velocity through{" "}
            <span className="text-gradient-accent">AI engineering</span>
          </h2>
          <p className="mx-auto max-w-2xl text-[var(--muted)] text-base md:text-lg leading-relaxed">
            {brand.summary}
          </p>
        </AnimateIn>

        {/* ── Stats row ── */}
        <AnimateIn delay={0.1} className="mb-12 md:mb-16">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-4 sm:p-5 text-center hover:border-[var(--border-accent)] transition-all duration-300"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 70%)" }}
                />
                <div className="mb-1 text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-gradient">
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
        <div className="mb-12 md:mb-16">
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
                  className={`relative h-full overflow-hidden rounded-2xl border bg-gradient-to-br ${card.accent} ${card.border} p-4 sm:p-5 transition-colors duration-300`}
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
                { label: "LinkedIn", href: meta.linkedin, icon: <IconLinkedIn size={16} /> },
                { label: "GitHub",   href: meta.github,   icon: <IconGitHub size={16} /> },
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
                  <IconExternalLink size={12} className="ml-auto" />
                </motion.a>
              ))}
            </div>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
