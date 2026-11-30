"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Professional Experience"
          title="Industry experience building production SaaS."
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Metadata & Measurable Impact */}
                <div className="lg:col-span-4 lg:border-r lg:border-[#E5E2DC] lg:pr-8">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A85D43]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Internship</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#191919]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#191919]">
                    {exp.company}{" "}
                    <span className="font-normal text-[#737373]">
                      ({exp.project})
                    </span>
                  </p>

                  <div className="mt-4 space-y-1.5 font-mono text-xs text-[#737373]">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#A85D43]" />
                      <span>{exp.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#A85D43]" />
                      <span>{exp.period}</span>
                    </p>
                  </div>

                  {/* Measurable Contributions */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#E5E2DC] pt-6">
                    {exp.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-md border border-[#E5E2DC] bg-[#F7F6F2] p-3.5"
                      >
                        <p className="font-display text-2xl font-bold text-[#A85D43]">
                          {metric.value}
                        </p>
                        <p className="mt-1 font-mono text-[11px] leading-snug text-[#737373]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Responsibilities & Engineering Contributions */}
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                    Responsibilities &amp; Contributions
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#191919] sm:text-base"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A85D43]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
