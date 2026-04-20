"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

const { experience, education } = siteData;

const companyGradients: Record<string, string> = {
  Coditas:               "from-indigo-500 to-violet-500",
  "Logicrays Technologies": "from-blue-500 to-cyan-500",
  "Declone Labs":        "from-violet-500 to-purple-500",
  "Crelio Health":       "from-emerald-500 to-teal-500",
  Wingify:               "from-orange-500 to-amber-500",
};

export default function Experience() {
  return (
    <section id="experience" aria-label="Work experience" className="section-padding relative">
      {/* Glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] translate-x-1/2 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <Container>
        <div className="grid gap-10 lg:gap-16 lg:grid-cols-[1fr_2fr]">
          {/* ── Left sidebar ── */}
          <div>
            <AnimateIn>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Experience
              </span>
              <h2
                className="font-heading mt-6 mb-4"
              >
                4+ Years of{" "}
                <span className="text-gradient-accent">Shipping</span>
              </h2>
              <p className="mb-8 text-[var(--muted)] leading-relaxed">
                From intern contributor to enterprise software engineer — a trajectory
                defined by curiosity, ownership, and consistent delivery at scale.
              </p>
            </AnimateIn>

            {/* Education */}
            <AnimateIn delay={0.15}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-lg"
                    style={{ background: "rgba(99,102,241,0.15)" }}
                    aria-hidden="true"
                  >
                    🎓
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
                    Education
                  </span>
                </div>
                <div className="font-semibold text-sm text-[var(--foreground)] leading-snug mb-1">
                  {education.degree}
                </div>
                <div className="text-sm text-[var(--muted)] mb-1">
                  {education.institution}
                </div>
                <div className="text-xs text-[var(--muted)]">
                  {education.year} · {education.location}
                </div>
              </div>
            </AnimateIn>

            {/* Quick facts */}
            <AnimateIn delay={0.2}>
              <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">
                  Career facts
                </div>
                {[
                  { label: "Started", value: "July 2021" },
                  { label: "Roles", value: "5 positions" },
                  { label: "Domains", value: "Healthcare, SaaS, GRC" },
                  { label: "Stack", value: "React · Next.js · TypeScript" },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0"
                  >
                    <span className="text-xs text-[var(--muted)]">{fact.label}</span>
                    <span className="text-xs font-semibold text-[var(--foreground-soft)]">{fact.value}</span>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>

          {/* ── Timeline ── */}
          <div className="relative">
            {/* Animated vertical gradient line — aligns with smaller avatar on mobile */}
            <motion.div
              className="absolute left-[15px] sm:left-[19px] top-0 bottom-0 w-px"
              style={{
                background: "linear-gradient(to bottom, var(--accent), var(--accent-secondary), transparent)",
              }}
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
              aria-hidden="true"
            />

            <div className="space-y-6 sm:space-y-7">
              {experience.map((job, i) => {
                const gradient = companyGradients[job.company] ?? "from-indigo-500 to-violet-500";
                return (
                  <motion.article
                    key={job.company}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true, margin: "-60px" }}
                    className="relative pl-10 sm:pl-14"
                  >
                    {/* Timeline avatar — 32px on mobile, 40px on desktop */}
                    <div
                      className={`absolute left-0 top-1 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-white text-[10px] sm:text-xs font-bold shadow-lg ring-2 ring-[var(--background)]`}
                      aria-hidden="true"
                    >
                      {job.company.slice(0, 2).toUpperCase()}
                    </div>

                    <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-4 sm:p-5 transition-all duration-300 hover:border-[var(--border-accent)] hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]">
                      {/* Job header — date stays left-aligned on mobile, right-aligned on sm+ */}
                      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-heading font-bold text-[var(--foreground)] text-base">
                              {job.company}
                            </span>
                            {job.current && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success-muted)] bg-[var(--success-muted)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--success)]">
                                <span className="relative flex h-1.5 w-1.5">
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                                </span>
                                Current
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-[var(--muted)]">{job.role}</div>
                        </div>
                        <div className="text-left sm:text-right text-xs text-[var(--muted)] shrink-0">
                          <div className="font-medium">{job.period}</div>
                          <div>{job.location}</div>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="mb-4 space-y-2">
                        {job.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full"
                              style={{ background: "var(--accent)" }}
                              aria-hidden="true"
                            />
                            {h}
                          </li>
                        ))}
                      </ul>

                      {/* Tech */}
                      <div className="flex flex-wrap gap-1.5">
                        {job.tech.map((t) => (
                          <span key={t} className="tech-pill">{t}</span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
