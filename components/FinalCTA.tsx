"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "./ui/Button";

export default function FinalCTA() {
  return (
    <section className="relative py-40 px-6 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center max-w-2xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF] mb-6">
          Stop rehearsing into the void.
        </h2>
        <p className="text-lg text-[#8B92A9] mb-10 leading-relaxed">
          Upload your deck. Meet your toughest audience.
          <br />
          Walk into the room ready.
        </p>
        <a href="https://calendly.com/sathvisiva/30min" target="_blank" rel="noopener noreferrer">
          <Button variant="primary" size="lg">
            Start rehearsing free <ArrowRight size={18} className="ml-2" />
          </Button>
        </a>
        <p className="mt-6 text-sm text-[#4A5068]">
          No credit card required. First 3 sessions free.
        </p>
      </motion.div>
    </section>
  );
}
