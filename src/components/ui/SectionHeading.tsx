"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-12 border-b border-[#E5E2DC] pb-8 md:mb-14", className)}
    >
      <div className="mb-3 flex items-center gap-2.5 font-mono text-xs text-[#737373]">
        <span className="font-medium text-[#A85D43]">{index}</span>
        <span>/</span>
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#191919] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#737373]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
