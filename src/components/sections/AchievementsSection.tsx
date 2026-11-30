"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Achievements & Certifications"
          title="Hackathons, leadership, and verified coursework."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Achievements & Leadership */}
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
              Achievements &amp; Involvement
            </p>
            <div className="divide-y divide-[#E5E2DC] rounded-lg border border-[#E5E2DC] bg-white">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#191919]">
                      {item.title}
                    </h3>
                    {item.period && (
                      <span className="font-mono text-xs text-[#A85D43]">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[#737373]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
              Certifications
            </p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="rounded-lg border border-[#E5E2DC] bg-white p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#A85D43]">
                <Award className="h-4 w-4" />
                <span>Course Completions</span>
              </div>

              <ul className="divide-y divide-[#E5E2DC]">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex items-start justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#191919]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#737373]">
                        {cert.issuer}
                      </p>
                    </div>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A85D43]" />
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
