"use client";

import dynamic from "next/dynamic";

// `ssr: false` is only valid inside a Client Component in Next.js 15.
// This thin wrapper keeps page.tsx as a pure Server Component while
// still deferring CursorGlow (window-dependent) from the SSR pass.
const CursorGlow = dynamic(() => import("./CursorGlow"), { ssr: false });

export default function CursorGlowWrapper() {
  return <CursorGlow />;
}
