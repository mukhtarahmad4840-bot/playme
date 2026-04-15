/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col gap-6 max-w-[1440px] mx-auto">
      <div className="grid lg:grid-cols-[320px_1fr] gap-6 flex-1">
        {/* Sidebar Column */}
        <aside className="flex flex-col gap-6">
          <div className="font-serif italic text-3xl font-bold tracking-tighter px-2">play-me.</div>
          <Hero />
          <div className="glass p-6 rounded-[20px]">
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-4 block">About</span>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Based in London, working globally. Specialist in high-fidelity prototypes and premium interface design.
            </p>
          </div>
        </aside>

        {/* Main Content Column */}
        <main className="flex flex-col gap-6">
          <Projects />
          <div className="grid md:grid-cols-2 gap-6">
            <Experience />
            <Skills />
          </div>
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}


