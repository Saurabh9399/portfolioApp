"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";
import {
  IconEmail,
  IconLinkedIn,
  IconGitHub,
  IconPhone,
  IconExternalLink,
} from "@/lib/icons";

const { meta } = siteData;

const contactCards = [
  {
    label: "Email",
    value: meta.email,
    href: `mailto:${meta.email}`,
    description: "Best for initial outreach",
    external: false,
    icon: <IconEmail size={20} />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saurabh-jirapure",
    href: meta.linkedin,
    description: "Connect professionally",
    external: true,
    icon: <IconLinkedIn size={20} />,
  },
  {
    label: "GitHub",
    value: "github.com/Saurabh9399",
    href: meta.github,
    description: "Browse my code",
    external: true,
    icon: <IconGitHub size={20} />,
  },
  {
    label: "Phone",
    value: meta.phone,
    href: `tel:${meta.phone.replace(/\s/g, "")}`,
    description: "Direct contact",
    external: false,
    icon: <IconPhone size={20} />,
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
        <AnimateIn className="mb-10 md:mb-12">
          <div
            className="relative overflow-hidden rounded-3xl p-6 sm:p-10 md:p-16 text-center"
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
                className="font-heading mt-4 mb-5"
              >
                Ready to Build Something{" "}
                <span className="text-gradient-accent">Remarkable?</span>
              </h2>

              <p className="mx-auto mb-10 max-w-lg text-[var(--muted)] text-base md:text-lg leading-relaxed">
                I&apos;m actively exploring new opportunities where I can apply
                AI-augmented engineering, deep React/Next.js expertise, and a
                performance-first mindset to real problems at scale.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <motion.a
                  href={`mailto:${meta.email}`}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-6 sm:px-8 py-4 text-base font-bold text-white btn-primary transition-all"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <IconEmail size={18} />
                  Send Me a Message
                </motion.a>

                <motion.a
                  href={meta.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[var(--border-hover)] glass px-6 sm:px-8 py-4 text-base font-semibold text-[var(--foreground)] hover:border-[var(--border-accent)] transition-all"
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
                  <IconExternalLink
                    size={14}
                    className="text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-1 group-hover:translate-x-0"
                  />
                </div>
                {/* min-w-0 lets truncate work inside a flex-col parent */}
                <div className="min-w-0">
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
