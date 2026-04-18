"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

const { skills } = siteData;

const categoryIcons: Record<string, string> = {
  "Languages & Frameworks": "⚙️",
  "State & Data":            "🗄",
  "Styling & UI":            "🎨",
  "Real-time & Infra":       "🔄",
  "Testing & Quality":       "✅",
  "AI & Tooling":            "🤖",
  "Auth & Integrations":     "🔗",
};

const categoryAccents: Record<string, string> = {
  "Languages & Frameworks": "border-indigo-500/20 hover:border-indigo-500/40",
  "State & Data":            "border-blue-500/20 hover:border-blue-500/40",
  "Styling & UI":            "border-pink-500/20 hover:border-pink-500/40",
  "Real-time & Infra":       "border-cyan-500/20 hover:border-cyan-500/40",
  "Testing & Quality":       "border-emerald-500/20 hover:border-emerald-500/40",
  "AI & Tooling":            "border-violet-500/20 hover:border-violet-500/40",
  "Auth & Integrations":     "border-orange-500/20 hover:border-orange-500/40",
};

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="section-padding relative">
      {/* Right glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <Container>
        {/* Header */}
        <AnimateIn className="mb-16 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Technical Skills
          </span>
          <h2 className="mt-4 mb-4" style={{ fontFamily: "var(--font-sora, system-ui)" }}>
            Full-Stack Frontend <span className="text-gradient-accent">Depth</span>
          </h2>
          <p className="mx-auto max-w-xl text-[var(--muted)]">
            From rendering strategies to real-time systems and AI tooling — complete ownership
            of the frontend surface area.
          </p>
        </AnimateIn>

        {/* Core skills with animated progress bars */}
        <AnimateIn delay={0.1} className="mb-12">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-6 md:p-8">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
              Core Proficiencies
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.core.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--foreground-soft)]">
                      {skill.name}
                    </span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: "var(--accent-light)" }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "var(--gradient-primary)" }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{
                        delay: 0.35 + i * 0.07,
                        duration: 0.9,
                        ease: [0.21, 0.47, 0.32, 0.98],
                      }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* Skill category grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.categories.map((cat, i) => (
            <AnimateIn key={cat.label} delay={0.05 * i}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`h-full rounded-xl border bg-[var(--surface-raised)] p-5 transition-all duration-300 ${
                  categoryAccents[cat.label] ?? "border-[var(--border)] hover:border-[var(--border-hover)]"
                }`}
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-base" aria-hidden="true">
                    {categoryIcons[cat.label]}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    {cat.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span key={s} className="tech-pill">{s}</span>
                  ))}
                </div>
              </motion.div>
            </AnimateIn>
          ))}
        </div>

        {/* AI tooling spotlight */}
        <AnimateIn delay={0.15}>
          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-2xl p-7 md:p-8"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(168,85,247,0.06) 100%)",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            {/* Glow orb */}
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl opacity-50"
              style={{ background: "radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl"
                style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}
                aria-hidden="true"
              >
                🤖
              </div>
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h3
                    className="font-bold text-[var(--foreground)]"
                    style={{ fontFamily: "var(--font-sora, system-ui)" }}
                  >
                    AI-Augmented Engineering
                  </h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    2026 Differentiator
                  </span>
                </div>
                <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
                  I integrate{" "}
                  <strong className="text-[var(--foreground-soft)]">Cursor IDE</strong>,{" "}
                  <strong className="text-[var(--foreground-soft)]">Model Context Protocol (MCP)</strong>,
                  and{" "}
                  <strong className="text-[var(--foreground-soft)]">LLM tooling</strong>{" "}
                  into my daily engineering workflow — automating repetitive tasks, improving
                  code reviews, and accelerating feature delivery. This is rare in frontend
                  engineering and a measurable competitive advantage.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimateIn>
      </Container>
    </section>
  );
}
