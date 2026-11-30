"use client";

import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AchievementsSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Experience & Trajectory"
          title="Continuous building and technical focus."
        />

        <div className="divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-[#A85D43]">
                  {item.period}
                </p>
                <p className="mt-1 font-mono text-xs text-[#737373]">
                  {item.category}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#191919]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#737373]">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#737373]">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded border border-[#E5E2DC] bg-white px-2.5 py-1 font-mono text-[11px] text-[#191919]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
