"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

const { projects } = siteData;

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  "Enterprise SaaS":   { bg: "bg-indigo-500/10", text: "text-indigo-300", border: "border-indigo-500/25" },
  "Healthcare":        { bg: "bg-emerald-500/10", text: "text-emerald-300", border: "border-emerald-500/25" },
  "Geospatial / Real-time": { bg: "bg-violet-500/10", text: "text-violet-300", border: "border-violet-500/25" },
  "SaaS / Consulting": { bg: "bg-blue-500/10", text: "text-blue-300", border: "border-blue-500/25" },
};

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const colors = categoryColors[project.category] ?? {
    bg: "bg-slate-500/10", text: "text-slate-300", border: "border-slate-500/25",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      viewport={{ once: true, margin: "-60px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] transition-all duration-500 hover:border-[var(--border-accent)] hover:shadow-[0_0_40px_rgba(99,102,241,0.12)]"
    >
      {/* ── Gradient glow on hover ── */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700"
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.10) 0%, transparent 70%)",
        }}
      />

      {/* ── Top accent line ── */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: hovered
            ? "linear-gradient(90deg, transparent, var(--accent), var(--accent-secondary), transparent)"
            : "linear-gradient(90deg, transparent, transparent)",
          transition: "all 0.4s ease",
        }}
      />

      <div className="p-7 md:p-8">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${colors.bg} ${colors.text} ${colors.border}`}
              >
                <span className="h-1 w-1 rounded-full bg-current" />
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success-muted)] bg-[var(--success-muted)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--success)]">
                <span className="h-1 w-1 rounded-full bg-current" />
                {project.status}
              </span>
            </div>

            <h3
              className="text-xl font-bold text-[var(--foreground)] transition-colors duration-200 group-hover:text-[var(--accent-light)] md:text-2xl"
              style={{ fontFamily: "var(--font-sora, system-ui)", letterSpacing: "-0.02em" }}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {project.client} · {project.period}
            </p>
          </div>
        </div>

        {/* 3-column case study grid */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Problem */}
          <div className="rounded-xl border border-red-500/10 bg-red-500/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/15 text-red-400 text-[10px] font-bold">!</div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-400/70">Problem</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">{project.problem}</p>
          </div>

          {/* Solution */}
          <div className="rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/15 text-blue-400 text-[10px] font-bold">→</div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400/70">Solution</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">{project.solution}</p>
          </div>

          {/* Impact */}
          <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">✓</div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/70">Impact</span>
            </div>
            <ul className="space-y-1.5">
              {project.impact.map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--success)]" />
                  <span className="text-[11px] leading-relaxed text-[var(--muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCardSmall({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const colors = categoryColors[project.category] ?? {
    bg: "bg-slate-500/10", text: "text-slate-300", border: "border-slate-500/25",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
      viewport={{ once: true, margin: "-50px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      className="group relative h-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-6 transition-all duration-300 hover:border-[var(--border-accent)] hover:shadow-[0_8px_32px_rgba(99,102,241,0.12)]"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="mb-3 flex flex-wrap gap-2">
        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${colors.bg} ${colors.text} ${colors.border}`}>
          {project.category}
        </span>
      </div>

      <h3
        className="mb-1 font-bold text-[var(--foreground)] group-hover:text-[var(--accent-light)] transition-colors text-lg"
        style={{ fontFamily: "var(--font-sora, system-ui)", letterSpacing: "-0.02em" }}
      >
        {project.title}
      </h3>
      <p className="mb-4 text-xs text-[var(--muted)]">{project.client} · {project.period}</p>
      <p className="mb-4 text-sm text-[var(--muted)] leading-relaxed">{project.solution}</p>

      <div className="mb-4">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Key Impact</div>
        <ul className="space-y-1">
          {project.impact.slice(0, 2).map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-xs text-[var(--muted)]">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--success)]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((t) => (
          <span key={t} className="tech-pill">{t}</span>
        ))}
        {project.tech.length > 5 && (
          <span className="tech-pill">+{project.tech.length - 5}</span>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.highlight);
  const others = projects.filter((p) => !p.highlight);

  return (
    <section id="projects" aria-label="Projects" className="section-padding relative">
      {/* Glow */}
      <div
        className="pointer-events-none absolute left-0 top-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container>
        {/* Header */}
        <AnimateIn className="mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Selected Work
          </span>
          <h2
            className="mt-4 mb-4"
            style={{ fontFamily: "var(--font-sora, system-ui)" }}
          >
            Impact Over{" "}
            <span className="text-gradient-accent">Features</span>
          </h2>
          <p className="max-w-xl text-[var(--muted)] text-base leading-relaxed">
            Every project ships with a clear problem, a deliberate solution, and
            measurable outcomes. Engineering for business value — not just functionality.
          </p>
        </AnimateIn>

        {/* Featured projects */}
        <div className="mb-8 space-y-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        {others.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((project, i) => (
              <ProjectCardSmall key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
