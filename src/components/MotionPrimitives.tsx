"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  yOffset = 18,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "start" | "center";
  theme?: "light" | "dark";
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "start",
  theme = "light",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <Reveal
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-start"}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wider uppercase mb-5 ${
          isDark
            ? "border-[#19C3B1]/30 bg-[#19C3B1]/10 text-[#19C3B1]"
            : "border-[#0B1F3A]/10 bg-[#F4F7F8] text-[#0B1F3A]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.14] ${
          isDark ? "text-white" : "text-[#0B1F3A]"
        }`}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-slate-300" : "text-[#64748B]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
