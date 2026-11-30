"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const HIGHLIGHT_ROWS = [
  {
    label: "Degree",
    value: PROFILE.education.degree,
  },
  {
    label: "Institution",
    value: PROFILE.education.institution,
  },
  {
    label: "Affiliation",
    value: PROFILE.education.affiliation,
  },
  {
    label: "Graduation",
    value: PROFILE.education.graduation,
  },
  {
    label: "CGPA",
    value: PROFILE.education.cgpa,
    accent: true,
  },
  {
    label: "Location",
    value: PROFILE.location,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About"
          title="Software built with clarity, depth, and engineering discipline."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "text-lg leading-relaxed font-medium text-[#191919] sm:text-xl"
                    : "text-base leading-relaxed text-[#737373]"
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[#737373]">
              Education &amp; Details
            </p>
            <dl className="divide-y divide-[#E5E2DC]">
              {HIGHLIGHT_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-xs text-[#737373]">
                    {row.label}
                  </dt>
                  <dd
                    className={
                      row.accent
                        ? "font-display text-base font-bold text-[#A85D43] sm:text-right"
                        : "text-sm font-medium text-[#191919] sm:text-right"
                    }
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
