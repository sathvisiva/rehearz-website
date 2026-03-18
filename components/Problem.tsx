"use client";

import { motion } from "framer-motion";
import SectionLabel from "./ui/SectionLabel";

const competitors = [
  "Generic filler word counts",
  "Generic pace feedback",
  "No knowledge of your deck",
  '"Um" detector. That\'s it.',
];

const rehearzAdvantages = [
  "Questions from your exact slide content",
  "Scores your answers, not just your delivery",
  "Flags unsupported claims before you pitch",
  "Reads charts, images, and speaker notes",
];

export default function Problem() {
  return (
    <section id="product" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel>// THE PROBLEM</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF] leading-tight">
            Every other coach
            <br />
            ignores your slides.
          </h2>
          <div className="mt-8 max-w-2xl space-y-4 text-lg text-[#8B92A9] leading-relaxed">
            <p>
              Orai. Yoodli. Poised. They coach how you speak.
              <br />
              Not what you&apos;re saying. Not whether your claims hold up.
              <br />
              Not what a skeptical CFO will actually ask.
            </p>
            <p className="text-[#F0F2FF] font-medium">
              Rehearz reads every slide. Then it attacks.
            </p>
          </div>
        </motion.div>

        {/* Comparison */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#111318] border border-[#1F2330] rounded-2xl p-8"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-[#4A5068] mb-6">
              Other tools
            </p>
            <ul className="space-y-4">
              {competitors.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#4A5068] line-through decoration-[#4A5068]/40"
                >
                  <span className="text-[#EF4444]/60 shrink-0 mt-0.5">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#111318] border border-[#2A2F42] rounded-2xl p-8 relative overflow-hidden"
          >
            {/* Gradient left border */}
            <div className="absolute left-0 top-0 bottom-0 w-1 gradient-bg rounded-l-2xl" />
            <p className="text-xs font-mono uppercase tracking-widest text-[#7C3AED] mb-6">
              Rehearz
            </p>
            <ul className="space-y-4">
              {rehearzAdvantages.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#F0F2FF]"
                >
                  <span className="gradient-text shrink-0 mt-0.5 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
