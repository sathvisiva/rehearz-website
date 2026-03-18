"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle } from "lucide-react";
import SectionLabel from "./ui/SectionLabel";
import { PERSONAS } from "@/lib/constants";

function UploadMockup() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 1000),
      setTimeout(() => setStage(2), 2500),
      setTimeout(() => setStage(3), 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="bg-[#111318] border border-[#2A2F42] rounded-2xl p-6 w-full max-w-sm">
      <div className="border-2 border-dashed border-[#2A2F42] rounded-xl p-8 flex flex-col items-center gap-4 transition-colors duration-300"
        style={{ borderColor: stage >= 1 ? "#7C3AED" : undefined }}
      >
        {stage < 1 ? (
          <>
            <Upload size={32} className="text-[#4A5068]" />
            <p className="text-sm text-[#4A5068]">Drag your deck here</p>
          </>
        ) : stage < 3 ? (
          <>
            <p className="text-sm text-[#8B92A9] font-mono">Series_A_Pitch.pdf</p>
            <div className="w-full bg-[#1A1D26] rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: stage >= 2 ? "100%" : "60%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full gradient-bg rounded-full"
              />
            </div>
            <p className="text-xs text-[#4A5068] font-mono">
              {stage >= 2 ? "Parsing slides..." : "Uploading..."}
            </p>
          </>
        ) : (
          <>
            <CheckCircle size={32} className="text-[#22C55E]" />
            <p className="text-sm text-[#22C55E] font-mono">14 slides parsed</p>
          </>
        )}
      </div>
    </div>
  );
}

function PersonaSelector() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % PERSONAS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full max-w-sm">
      {PERSONAS.map((persona, i) => (
        <motion.div
          key={persona.name}
          animate={{
            borderColor: i === active ? persona.color : "#2A2F42",
            backgroundColor: i === active ? `${persona.color}10` : "#111318",
          }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#2A2F42] bg-[#111318]"
        >
          <span className="text-xl">{persona.emoji}</span>
          <span
            className="text-sm font-medium"
            style={{ color: i === active ? persona.color : "#8B92A9" }}
          >
            {persona.name}
          </span>
          {i === active && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="ml-auto text-xs font-mono px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${persona.color}20`, color: persona.color }}
            >
              Selected
            </motion.span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function ChatMockup() {
  return (
    <div className="bg-[#111318] border border-[#2A2F42] rounded-2xl p-6 w-full max-w-sm space-y-4">
      {/* User message */}
      <div className="self-end ml-8">
        <div className="bg-[#1A1D26] rounded-2xl rounded-br-md px-4 py-3">
          <p className="text-sm text-[#8B92A9]">
            &ldquo;Our CAC is $240 with a 14-month payback period.&rdquo;
          </p>
        </div>
        <p className="text-[10px] text-[#4A5068] mt-1 text-right font-mono">You</p>
      </div>
      {/* AI message */}
      <div className="mr-8">
        <div className="bg-[#7C3AED]/10 border border-[#7C3AED]/30 rounded-2xl rounded-bl-md px-4 py-3">
          <p className="text-sm text-[#F0F2FF]">
            &ldquo;That payback period assumes zero churn. What happens to your unit economics
            if monthly churn is 3%?&rdquo;
            <span className="inline-block w-0.5 h-4 bg-[#7C3AED] ml-1 align-middle animate-blink" />
          </p>
        </div>
        <p className="text-[10px] text-[#7C3AED] mt-1 font-mono">Skeptical VC</p>
      </div>
    </div>
  );
}

const steps = [
  {
    number: "01",
    title: "Upload your deck",
    description:
      "Upload any PDF or PPTX — or connect Google Slides directly. Rehearz parses every slide: text, speaker notes, charts, and images.",
    mockup: <UploadMockup />,
  },
  {
    number: "02",
    title: "Choose your audience",
    description:
      "Pick who you're presenting to. The AI adjusts its vocabulary, hostility level, and domain knowledge to match your real audience.",
    mockup: <PersonaSelector />,
  },
  {
    number: "03",
    title: "Rehearse under fire",
    description:
      "Practice live. The AI reads your current slide and interrupts with the exact questions your audience will ask. Answer verbally. Get scored.",
    mockup: <ChatMockup />,
  },
];

export default function HowItWorks() {
  return (
    <section id="personas" className="py-32 px-6">
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <SectionLabel>// HOW IT WORKS</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF]">
            Three steps to pitch-ready.
          </h2>
        </motion.div>

        <div className="space-y-24">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-12 md:gap-16`}
            >
              {/* Text */}
              <div className="flex-1 max-w-lg">
                <span className="text-6xl md:text-8xl font-bold text-[#1A1D26] select-none">
                  {step.number}
                </span>
                <h3 className="text-2xl md:text-3xl font-semibold text-[#F0F2FF] tracking-tight -mt-4 mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-[#8B92A9] leading-relaxed">
                  {step.description}
                </p>
              </div>
              {/* Mockup */}
              <div className="flex-1 flex justify-center">{step.mockup}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
