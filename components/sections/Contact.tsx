"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

const { meta } = siteData;

const contactCards = [
  {
    label: "Email",
    value: meta.email,
    href: `mailto:${meta.email}`,
    description: "Best for initial outreach",
    external: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2.5" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saurabh-jirapure",
    href: meta.linkedin,
    description: "Connect professionally",
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/Saurabh9399",
    href: meta.github,
    description: "Browse my code",
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: meta.phone,
    href: `tel:${meta.phone.replace(/\s/g, "")}`,
    description: "Direct contact",
    external: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.85 12.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="section-padding relative overflow-hidden">
      {/* Center glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <Container>
        {/* ── Hero CTA Banner ── */}
        <AnimateIn className="mb-12">
          <div
            className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.10) 0%, rgba(168,85,247,0.06) 100%)",
              border: "1px solid rgba(99,102,241,0.22)",
            }}
          >
            {/* Grid pattern inside */}
            <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />

            {/* Corner glows */}
            <div
              className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full blur-3xl opacity-40"
              style={{ background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 h-52 w-52 rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                </span>
                Available for opportunities
              </span>

              <h2
                className="mt-4 mb-5"
                style={{ fontFamily: "var(--font-sora, system-ui)" }}
              >
                Ready to Build Something{" "}
                <span className="text-gradient-accent">Remarkable?</span>
              </h2>

              <p className="mx-auto mb-10 max-w-lg text-[var(--muted)] text-base md:text-lg leading-relaxed">
                I&apos;m actively exploring new opportunities where I can apply
                AI-augmented engineering, deep React/Next.js expertise, and a
                performance-first mindset to real problems at scale.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href={`mailto:${meta.email}`}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-base font-bold text-white btn-primary transition-all"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2.5" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  Send Me a Message
                </motion.a>

                <motion.a
                  href={meta.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hover)] glass px-8 py-4 text-base font-semibold text-[var(--foreground)] hover:border-[var(--border-accent)] transition-all"
                >
                  View LinkedIn
                </motion.a>
              </div>
            </div>
          </div>
        </AnimateIn>

        {/* ── Contact cards ── */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, i) => (
            <AnimateIn key={card.label} delay={0.07 * i}>
              <motion.a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-5 transition-all duration-300 hover:border-[var(--border-accent)] hover:shadow-[0_8px_32px_rgba(99,102,241,0.10)]"
                aria-label={`${card.label}: ${card.value}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)] transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "var(--accent-muted)",
                      border: "1px solid var(--border-accent)",
                    }}
                  >
                    {card.icon}
                  </div>
                  <svg
                    width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    className="text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-1 group-hover:translate-x-0"
                    aria-hidden="true"
                  >
                    <path d="M1 11L11 1M7 1h4v4" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1">
                    {card.label}
                  </div>
                  <div className="text-sm font-semibold text-[var(--foreground)] truncate mb-0.5">
                    {card.value}
                  </div>
                  <div className="text-xs text-[var(--muted)]">{card.description}</div>
                </div>
              </motion.a>
            </AnimateIn>
          ))}
        </div>

        {/* Footer */}
        <AnimateIn delay={0.25} className="mt-16 text-center">
          <div className="section-divider mb-8" />
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white mb-3"
              style={{ background: "var(--gradient-primary)" }}
            >
              SJ
            </div>
            <div className="text-sm text-[var(--muted)]">
              Built with Next.js 15 · React 19 · Tailwind CSS · Framer Motion
            </div>
            <div className="text-xs text-[var(--muted)] opacity-60">
              © {new Date().getFullYear()} Saurabh Jirapure. All rights reserved.
            </div>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
