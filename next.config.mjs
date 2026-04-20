/** @type {import('next').NextConfig} */

// Detect whether we're building for production.
// In dev, Framer Motion uses eval() internally; in prod the minified bundle does not.
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  // Remove X-Powered-By: Next.js from every response
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // ── Clickjacking ────────────────────────────────────────────
          { key: "X-Frame-Options", value: "DENY" },

          // ── MIME sniffing ───────────────────────────────────────────
          { key: "X-Content-Type-Options", value: "nosniff" },

          // ── Referrer ────────────────────────────────────────────────
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

          // ── Browser feature permissions ─────────────────────────────
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },

          // ── HSTS (only meaningful once deployed on HTTPS) ───────────
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },

          // ── Cross-Origin Opener Policy ──────────────────────────────
          // Prevents a cross-origin window from keeping a reference to
          // this browsing context (Spectre mitigation for shared memory).
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },

          // ── Cross-Origin Resource Policy ────────────────────────────
          // Blocks other origins from loading our resources (images, fonts)
          // via <img> or <script> — prevents hotlinking + side-channel attacks.
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },

          // ── Content Security Policy ─────────────────────────────────
          // In production: 'unsafe-eval' is REMOVED — Framer Motion's prod
          // bundle does not need it. Only kept in dev for the HMR runtime.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // unsafe-eval only in dev (Next.js HMR + Framer Motion dev build need it)
              isDev
                ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
                : "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              // data: and blob: needed for Next.js Image component internals
              "img-src 'self' data: blob: https:",
              // Only allow network requests back to same origin
              "connect-src 'self'",
              // Prevents this page from being iframed anywhere
              "frame-ancestors 'none'",
              // Prevent base tag injection attacks
              "base-uri 'self'",
              // Prevent form hijacking
              "form-action 'self'",
              // Disallow plugins (Flash etc.)
              "object-src 'none'",
              // Block workers from untrusted origins
              "worker-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
