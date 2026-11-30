"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
} from "lucide-react";
import { FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const flagship = FEATURED_PROJECTS[0];

  return (
    <section
      id="hero"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        {/* Left Typography-Focused Editorial Column */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-mono text-xs tracking-[0.14em] text-[#A85D43]"
          >
            {PROFILE.introLabel}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-4 font-display text-2xl font-bold tracking-tight text-[#191919] sm:text-3xl"
          >
            {PROFILE.displayName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[#191919] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {PROFILE.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#737373] sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#191919] px-5 py-3 text-sm font-medium text-[#F7F6F2] transition-colors duration-200 hover:bg-[#A85D43]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumePath}
              download="Machavarapu_Prabhu_Satwika_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-[#191919] bg-white px-5 py-3 text-sm font-medium text-[#191919] transition-colors duration-200 hover:border-[#A85D43] hover:text-[#A85D43]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-white px-5 py-3 text-sm font-medium text-[#191919] transition-colors duration-200 hover:border-[#191919]"
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4 text-[#737373]" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-8 font-mono text-xs text-[#737373]"
          >
            {PROFILE.availabilityLine}
          </motion.p>
        </div>

        {/* Right Column: Clean Editorial Preview of Final-Year Project */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-lg border border-[#E5E2DC] bg-white p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#A85D43]">
              Final-Year Project
            </span>
            <span className="font-mono text-[11px] text-[#737373]">
              01 / AI Systems
            </span>
          </div>

          <h2 className="mt-4 font-display text-xl font-bold text-[#191919]">
            Git-Analyzer
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#737373]">
            {flagship.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {["Python", "FastAPI", "Next.js 15", "ChromaDB", "Ollama"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-2 py-0.5 font-mono text-[11px] text-[#191919]"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#E5E2DC] pt-4">
            <a
              href="#projects"
              className="text-xs font-medium text-[#191919] transition-colors hover:text-[#A85D43]"
            >
              Read case study →
            </a>
            {flagship.githubUrl && (
              <a
                href={flagship.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#737373] transition-colors hover:text-[#191919]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Source</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
