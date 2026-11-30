"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { FEATURED_PROJECTS, Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  GitAnalyzerVisual,
  StockIntelligenceVisual,
  AgentMakerVisual,
  QuickGigVisual,
} from "./ProjectVisuals";

function renderVisual(type: Project["visualType"]) {
  switch (type) {
    case "git-analyzer":
      return <GitAnalyzerVisual />;
    case "stock-ai":
      return <StockIntelligenceVisual />;
    case "agent-maker":
      return <AgentMakerVisual />;
    case "quickgig":
      return <QuickGigVisual />;
  }
}

export function ProjectsSection() {
  const [flagship, stockAi, agentMaker, quickGig] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Selected Projects"
          title="Software systems built from architecture to interface."
          description="Highlighting my final-year project Git-Analyzer alongside full-stack AI, financial analytics, and cross-platform mobile builds."
        />

        {/* PROJECT 01: FLAGSHIP GIT-ANALYZER */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-10 rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] pb-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-medium text-[#A85D43]">
                {flagship.number}
              </span>
              <span className="text-[#E5E2DC]">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                {flagship.subtitle}
              </span>
            </div>

            {flagship.githubUrl && (
              <a
                href={flagship.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#191919] bg-[#191919] px-4 py-2 font-mono text-xs text-[#F7F6F2] transition-colors hover:border-[#A85D43] hover:bg-[#A85D43]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#191919] sm:text-3xl">
                {flagship.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#737373]">
                {flagship.description}
              </p>

              <div className="mt-6 border-t border-[#E5E2DC] pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#A85D43]">
                  Engineering Challenge
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#191919]">
                  {flagship.challenges}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E2DC] pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                  Key Capabilities
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {flagship.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#191919]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A85D43]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {flagship.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#191919]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              {renderVisual(flagship.visualType)}
            </div>
          </div>
        </motion.article>

        {/* PROJECT 02: REVERSED EDITORIAL LAYOUT */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-10 rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-5">
              {renderVisual(stockAi.visualType)}
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-xs text-[#737373]">
                <span className="font-medium text-[#A85D43]">
                  {stockAi.number}
                </span>
                <span>/</span>
                <span>{stockAi.subtitle}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#191919] sm:text-3xl">
                {stockAi.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#737373]">
                {stockAi.description}
              </p>

              <p className="mt-4 border-l-2 border-[#A85D43] pl-4 text-sm leading-relaxed text-[#191919]">
                {stockAi.challenges}
              </p>

              <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                {stockAi.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-[#191919]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A85D43]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {stockAi.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#191919]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>

        {/* PROJECTS 03 & 04: PAIRED EDITORIAL GRID */}
        <div className="grid gap-8 lg:grid-cols-2">
          {[agentMaker, quickGig].map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-[#737373]">
                  <span className="font-medium text-[#A85D43]">
                    {project.number}
                  </span>
                  <span>/</span>
                  <span>{project.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#191919]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#737373]">
                  {project.description}
                </p>

                <div className="mt-5">{renderVisual(project.visualType)}</div>

                <p className="mt-5 border-l-2 border-[#E5E2DC] pl-3.5 text-xs leading-relaxed text-[#737373]">
                  <strong className="text-[#191919]">Challenge: </strong>
                  {project.challenges}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#191919]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A85D43]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E5E2DC] pt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#191919]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
