"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionLabel from "./ui/SectionLabel";
import Button from "./ui/Button";
import { PRICING_PLANS } from "@/lib/constants";

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <SectionLabel>// PRICING</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF]">
            Simple pricing. No surprises.
          </h2>
          <p className="mt-4 text-lg text-[#8B92A9]">
            Start free. Upgrade when you&apos;re ready.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? "gradient-border bg-[#111318] scale-[1.02] shadow-[0_0_60px_rgba(124,58,237,0.15)]"
                  : "bg-[#111318] border border-[#2A2F42]"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-bg text-white text-xs font-mono font-medium uppercase tracking-wider px-4 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F0F2FF] mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-[#4A5068] mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[#F0F2FF]">{plan.price}</span>
                  {plan.period && (
                    <span className="text-[#4A5068] text-sm">{plan.period}</span>
                  )}
                </div>
                {plan.trial && (
                  <p className="text-xs text-[#7C3AED] mt-2 font-mono">{plan.trial}</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#8B92A9]">
                    <Check
                      size={16}
                      className={`shrink-0 mt-0.5 ${
                        plan.popular ? "text-[#7C3AED]" : "text-[#4A5068]"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="https://calendly.com/sathvisiva/30min" target="_blank" rel="noopener noreferrer" className="block">
                <Button
                  variant={plan.ctaVariant}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
