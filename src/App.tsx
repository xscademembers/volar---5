/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Scene from './components/Scene';
import { 
  Hero, 
  Opportunity, 
  WhatYouGet, 
  WhyVolarAlta, 
  TrustedBy, 
  Roundtable, 
  FinalCTA 
} from './components/Sections';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-teal z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Section Progress Rail */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            className="w-1 h-8 bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full h-full bg-brand-teal origin-top"
              style={{
                scaleY: useTransform(scrollYProgress, [i / 7, (i + 1) / 7], [0, 1])
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* 3D Background */}
      <Scene />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-black tracking-tighter">VOLAR ALTA</div>
        <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest">
          <a href="#" className="hover:text-brand-teal transition-colors">Platform</a>
          <a href="#" className="hover:text-brand-teal transition-colors">Solutions</a>
          <a href="#" className="hover:text-brand-teal transition-colors">Company</a>
          <a href="#" className="hover:text-brand-teal transition-colors text-brand-teal">Contact</a>
        </div>
      </nav>

      {/* Content */}
      <main className="relative z-10">
        <Hero />
        <Opportunity />
        <WhatYouGet />
        <WhyVolarAlta />
        <TrustedBy />
        <Roundtable />
        <FinalCTA />
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-20 border-t border-white/10 bg-brand-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm font-mono text-white/40">
            © 2026 VOLAR ALTA PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-xs font-mono text-white/40 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
