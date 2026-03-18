"use client";

import { motion } from "framer-motion";
import {
  Target,
  Drama,
  ShieldAlert,
  LayoutGrid,
  Zap,
  TrendingUp,
} from "lucide-react";
import SectionLabel from "./ui/SectionLabel";
import Card from "./ui/Card";
import { FEATURES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Target,
  Drama,
  ShieldAlert,
  LayoutGrid,
  Zap,
  TrendingUp,
};

export default function Features() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <SectionLabel>// WHAT YOU GET</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF]">
            Everything your deck can&apos;t tell you.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card hover className="p-8 h-full">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-5">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F0F2FF] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#8B92A9] leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
