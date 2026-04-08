import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Play, Shield, BarChart3, Zap, Globe, Cpu, Database, Award } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useRef } from 'react';

// --- Hero Section ---
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="z-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 border border-brand-teal/20 text-brand-teal text-xs font-mono mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-teal"></span>
            </span>
            OPERATING INTELLIGENCE LAYER
          </motion.div>
          
          <h1 className="text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 text-gradient">
            VOLAR ALTA <br />
            <span className="text-brand-teal teal-glow">INDUSTRIAL AI</span>
          </h1>
          
          <p className="text-xl text-white/60 max-w-xl mb-10 leading-relaxed">
            World-class cinematic enterprise AI for critical industrial infrastructure. 
            The operating intelligence layer for the world's critical infrastructure.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <button className="px-8 py-4 bg-brand-teal text-brand-dark font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 group">
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              <Play className="w-5 h-5 fill-current" />
              Watch Film
            </button>
          </div>
          
          <div className="pt-12 border-t border-white/10">
            <p className="text-xs font-mono text-white/40 uppercase tracking-widest mb-6">Trusted by global leaders</p>
            <div className="flex flex-wrap gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholder logos */}
              <div className="h-6 w-24 bg-white/20 rounded" />
              <div className="h-6 w-24 bg-white/20 rounded" />
              <div className="h-6 w-24 bg-white/20 rounded" />
            </div>
          </div>
        </motion.div>
        
        <div className="relative hidden lg:block">
          {/* Dashboard UI Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="glass-card p-6 w-[500px] absolute right-0 top-1/2 -translate-y-1/2 shadow-2xl shadow-brand-teal/20"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-teal/20 flex items-center justify-center">
                  <Cpu className="text-brand-teal w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-white/40">ASSET_ID</div>
                  <div className="text-sm font-bold">CHIMNEY_S_04</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono text-white/40">RISK_SCORE</div>
                <div className="text-xl font-bold text-brand-teal">84.2%</div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="h-32 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-end p-4 gap-1">
                  {[40, 70, 45, 90, 65, 80, 50, 75, 95, 60].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 1 + i * 0.1 }}
                      className="flex-1 bg-brand-teal/40 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-[10px] font-mono text-white/40">CORROSION</div>
                  <div className="text-lg font-bold">High</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-[10px] font-mono text-white/40">ANOMALY</div>
                  <div className="text-lg font-bold text-brand-teal">Detected</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- Section 02: The Opportunity ---
export function Opportunity() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-20 relative">
      <motion.div style={{ scale, opacity }} className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-6">THE OPPORTUNITY</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Industrial assets are failing silently. We turn hidden risks into operational intelligence.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Predict Failures", desc: "Anomaly prediction pulse detects issues before they become catastrophes.", icon: Shield },
            { title: "Intelligence Visibility", desc: "Control tower UI map provides a holistic view of your entire infrastructure.", icon: BarChart3 },
            { title: "Asset Worth", desc: "Digital valuation graphs track the real-time value and health of your assets.", icon: Zap },
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <item.icon className="w-24 h-24" />
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-brand-dark transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// --- Section 03: What You Get ---
export function WhatYouGet() {
  return (
    <section className="py-32 px-6 lg:px-20 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-8">WHAT YOU GET</h2>
            <div className="space-y-8">
              {[
                { title: "Shutdown Probability Timeline", desc: "Real-time forecasting of potential asset downtime." },
                { title: "Asset Health Map", desc: "Geospatial visualization of every critical component." },
                { title: "Maintenance Workflow Automation", desc: "AI-driven scheduling and resource allocation." },
                { title: "ESG Compliance Analytics", desc: "Automated reporting for environmental and safety standards." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-brand-teal font-mono text-sm">
                    0{i + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square glass-card p-8 flex flex-col gap-6">
              <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-mono text-white/40">ROI_COMPOUNDING</span>
                  <span className="text-brand-teal font-bold">+24%</span>
                </div>
                <div className="h-full flex items-end gap-2">
                  {[30, 45, 35, 60, 55, 80, 70, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-brand-teal/20 rounded-t-sm relative group">
                      <div style={{ height: `${h}%` }} className="absolute bottom-0 left-0 right-0 bg-brand-teal group-hover:bg-white transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-xl border border-white/10 p-4">
                  <div className="text-[10px] font-mono text-white/40 mb-2">MULTIMODAL_FUSION</div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-1 bg-brand-teal rounded-full" />)}
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl border border-white/10 p-4">
                  <div className="text-[10px] font-mono text-white/40 mb-2">INSPECTION_REPLAY</div>
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-1/2 h-full bg-brand-teal"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Section 04: Why Volar Alta ---
export function WhyVolarAlta() {
  return (
    <section className="py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-20 text-center">WHY VOLAR ALTA</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Six Years Field-First", value: "6+", unit: "Years", icon: Globe },
            { title: "Domain Expertise", value: "PhD", unit: "Systems", icon: Cpu },
            { title: "Ground Truth Data", value: "500k", unit: "Hours", icon: Database },
            { title: "Global Recognition", value: "EU", unit: "Awarded", icon: Award },
          ].map((item, i) => (
            <div key={i} className="p-8 border-l border-white/10 hover:bg-white/5 transition-colors">
              <item.icon className="text-brand-teal w-8 h-8 mb-6" />
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold tracking-tighter">{item.value}</span>
                <span className="text-sm font-mono text-white/40 uppercase">{item.unit}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <div className="w-12 h-1 bg-brand-teal/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Section 05: Trusted By ---
export function TrustedBy() {
  return (
    <section className="py-20 border-y border-white/10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <p className="text-center text-xs font-mono text-white/40 uppercase tracking-[0.3em] mb-12">EARNED TRUST FROM INDUSTRIAL SCALE</p>
        <div className="flex flex-wrap justify-center gap-12 lg:gap-24 opacity-30">
          {["RELIANCE", "TATA STEEL", "ADANI", "SHELL", "BP", "GE"].map((logo) => (
            <span key={logo} className="text-2xl font-black tracking-tighter hover:opacity-100 hover:text-brand-teal transition-all cursor-default">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Section 06: Industrial AI Roundtable ---
export function Roundtable() {
  return (
    <section className="py-32 px-6 lg:px-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-teal/5 rounded-full blur-[120px] -z-10" />
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-12">INDUSTRIAL AI ROUNDTABLE</h2>
        <div className="glass-card p-12 text-left relative">
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-brand-teal rounded-full flex items-center justify-center text-brand-dark">
            <Globe className="w-6 h-6" />
          </div>
          <p className="text-2xl font-medium leading-relaxed mb-8 italic text-white/90">
            "The future of industrial policy is being written in Mumbai. We are connecting the world's critical infrastructure through a unified intelligence layer."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10" />
            <div>
              <div className="font-bold">Executive Leadership</div>
              <div className="text-sm text-white/40">Volar Alta Private Limited</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Section 07: Final CTA ---
export function FinalCTA() {
  return (
    <section className="py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto glass-card p-12 lg:p-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/10 to-transparent" />
        <div className="relative z-10">
          <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
            ACTIVATE YOUR <br />
            <span className="text-brand-teal teal-glow">INTELLIGENCE LAYER</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">
            Join the world's most advanced industrial plants. Stabilize risk, compound ROI, and secure your infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-12 py-5 bg-brand-teal text-brand-dark font-bold rounded-full hover:scale-105 transition-transform relative overflow-hidden group">
              <span className="relative z-10">Book a Demo</span>
              <motion.div 
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-white/20 skew-x-12"
              />
            </button>
            <button className="px-12 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-colors relative overflow-hidden group">
              <span className="relative z-10">Contact Sales</span>
              <motion.div 
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-white/10 skew-x-12"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
