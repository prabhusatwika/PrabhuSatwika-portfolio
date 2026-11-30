"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Skills"
          title="Technologies and engineering tools."
          description="Organized across AI/ML systems, frontend interfaces, backend services, databases, and developer tooling."
        />

        <div className="divide-y divide-[#E5E2DC] overflow-hidden rounded-lg border border-[#E5E2DC] bg-white">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="grid gap-4 p-6 sm:p-7 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs text-[#A85D43]">
                  0{idx + 1}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#191919]">
                  {category.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-8">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-1.5 font-mono text-xs text-[#191919] transition-colors duration-200 hover:border-[#A85D43] hover:bg-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
