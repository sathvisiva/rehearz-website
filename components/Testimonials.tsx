"use client";

import { TESTIMONIALS } from "@/lib/constants";

function TestimonialCard({
  quote,
  author,
  role,
  stars,
}: {
  quote: string;
  author: string;
  role: string;
  stars: number;
}) {
  return (
    <div className="flex-shrink-0 w-[380px] bg-[#111318] border border-[#2A2F42] rounded-2xl p-6 mx-3">
      <div className="flex gap-0.5 text-[#F59E0B] mb-4 text-sm">
        {[...Array(stars)].map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <p className="text-[#F0F2FF] text-sm leading-relaxed mb-6">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="text-sm font-medium text-[#F0F2FF]">{author}</p>
        <p className="text-xs text-[#4A5068]">{role}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = [...TESTIMONIALS.slice(0, 4), ...TESTIMONIALS.slice(0, 4)];
  const row2 = [...TESTIMONIALS.slice(4), ...TESTIMONIALS.slice(4)];

  return (
    <section className="py-32 bg-[#080A0E] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center mb-16">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#4A5068] mb-4">
          // WHAT PEOPLE SAY
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-[-1.5px] text-[#F0F2FF]">
          Trusted by people who pitch for a living.
        </h2>
      </div>

      {/* Marquee row 1 */}
      <div className="relative mb-6 group">
        <div className="flex animate-marquee-left hover:[animation-play-state:paused]">
          {row1.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} {...t} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 */}
      <div className="relative group">
        <div className="flex animate-marquee-right hover:[animation-play-state:paused]">
          {row2.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
