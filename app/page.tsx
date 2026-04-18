import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
// CursorGlowWrapper houses `ssr: false` inside a Client Component
// (Next.js 15 requires dynamic({ ssr: false }) to live in a Client Component)
import CursorGlowWrapper from "@/components/ui/CursorGlowWrapper";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlowWrapper />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        {/* Subtle section dividers */}
        <div className="section-divider" aria-hidden="true" />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Projects />
        <div className="section-divider" aria-hidden="true" />
        <Experience />
        <div className="section-divider" aria-hidden="true" />
        <Contact />
      </main>
    </>
  );
}
