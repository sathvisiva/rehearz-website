"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto mt-16 px-4"
    >
      {/* Browser chrome */}
      <div className="rounded-2xl border border-[#2A2F42] bg-[#111318] shadow-2xl shadow-black/50 overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1F2330] bg-[#0E1015]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#EF4444]/60" />
            <div className="w-3 h-3 rounded-full bg-[#F59E0B]/60" />
            <div className="w-3 h-3 rounded-full bg-[#22C55E]/60" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-[#4A5068] font-mono">rehearz.io/session</span>
          </div>
        </div>

        {/* App content */}
        <div className="flex flex-col md:flex-row min-h-[340px]">
          {/* Slide panel */}
          <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-[#1F2330]">
            <div className="bg-[#0A0B0F] rounded-xl p-6 h-full flex flex-col">
              <p className="text-xs font-mono text-[#4A5068] uppercase tracking-wider mb-3">
                Slide 4 — Market Opportunity
              </p>
              <h4 className="text-lg font-semibold text-[#F0F2FF] mb-4">
                $4.2B TAM Growing at 40% CAGR
              </h4>
              {/* Fake bar chart */}
              <div className="flex items-end gap-2 h-24 mb-4">
                {[35, 50, 65, 78, 100].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t gradient-bg opacity-60"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[10px] text-[#4A5068] font-mono">
                      {2022 + i}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
                  <span className="text-xs text-[#8B92A9]">Enterprise coaching: 62% of TAM</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                  <span className="text-xs text-[#8B92A9]">SMB self-serve: 38% of TAM</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI panel */}
          <div className="flex-1 p-6 flex flex-col">
            <p className="text-xs font-mono text-[#4A5068] uppercase tracking-wider mb-4">
              AI Coach — Skeptical VC
            </p>
            <div className="flex-1 flex flex-col justify-center gap-4">
              {/* User bubble */}
              <div className="self-end max-w-[85%]">
                <div className="bg-[#1A1D26] rounded-2xl rounded-br-md px-4 py-3">
                  <p className="text-sm text-[#8B92A9]">
                    &ldquo;The market is growing at 40% CAGR driven by enterprise adoption of
                    AI coaching tools...&rdquo;
                  </p>
                </div>
              </div>
              {/* AI bubble */}
              <div className="self-start max-w-[85%]">
                <div className="bg-[#7C3AED]/10 border border-[#7C3AED]/30 rounded-2xl rounded-bl-md px-4 py-3">
                  <p className="text-sm text-[#F0F2FF]">
                    &ldquo;What is the source of the 40% market growth figure on this
                    slide?&rdquo;
                    <span className="inline-block w-0.5 h-4 bg-[#7C3AED] ml-1 align-middle animate-blink" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[#1F2330] bg-[#0E1015]">
          <div className="flex items-center gap-6 text-xs font-mono">
            <span className="text-[#8B92A9]">
              WPM: <span className="text-[#F0F2FF]">142</span>
            </span>
            <span className="text-[#8B92A9]">
              Confidence: <span className="text-[#22C55E]">78</span>
            </span>
            <span className="text-[#8B92A9]">
              Filler words: <span className="text-[#F59E0B]">3</span>
            </span>
          </div>
          <span className="text-xs font-mono text-[#4A5068]">Slide 4 of 12</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="gradient">
            <Play size={12} className="text-[#7C3AED]" fill="#7C3AED" />
            Used by 2,000+ founders and sales teams
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 text-5xl md:text-7xl font-bold tracking-[-2px] leading-[1.05] text-[#F0F2FF] max-w-3xl"
        >
          Practice like the
          <br />
          stakes are{" "}
          <span className="relative">
            <span className="gradient-text">real</span>
            <span className="absolute bottom-0 left-0 right-0 h-1 gradient-bg rounded-full opacity-60" />
          </span>
          .
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-[#8B92A9] max-w-[560px] leading-relaxed"
        >
          Rehearz reads your actual deck and interrogates you like your toughest audience
          — before you&apos;re in the room.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a href="https://calendly.com/sathvisiva/30min" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg">
              Start rehearsing free <ArrowRight size={18} className="ml-2" />
            </Button>
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-2"
        >
          <div className="flex gap-0.5 text-[#F59E0B]">
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <p className="text-sm text-[#4A5068] max-w-md italic">
            &ldquo;The AI asked me the exact question the VC asked 10 minutes later.&rdquo;
          </p>
          <p className="text-xs text-[#4A5068]">— Priya S., Series A Founder</p>
        </motion.div>
      </div>

      {/* Hero mockup */}
      <HeroMockup />
    </section>
  );
}
