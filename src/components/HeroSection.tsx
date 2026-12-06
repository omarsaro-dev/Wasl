"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { HeroAutomationDiagram } from "@/components/HeroAutomationDiagram";

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Clean Editorial Grid + Soft Top/Side Turquoise Glow */}
      <div className="bg-editorial-grid absolute inset-0 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 h-[520px] w-[520px] rounded-full bg-[#19C3B1]/[0.09] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left / Start: Typography & CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-start"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0B1F3A]/10 bg-[#F4F7F8] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0B1F3A]">
              <span className="h-2 w-2 rounded-full bg-[#19C3B1]" />
              <span>{t.hero.label}</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0B1F3A] leading-[1.12]">
              {t.hero.headlinePrefix}
              <span className="relative inline-block text-[#19C3B1]">
                {t.hero.headlineHighlight}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 inset-x-0 h-[3px] rounded-full bg-[#19C3B1]/35"
                />
              </span>
              {t.hero.headlineSuffix}
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#64748B]">
              {t.hero.supportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B1F3A] px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-[#0F2A4D] hover:shadow-[0_10px_28px_rgba(11,31,58,0.2)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 text-[#19C3B1] transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("projects");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B1F3A]/15 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B1F3A] transition-all duration-200 hover:border-[#19C3B1] hover:bg-[#F4F7F8]"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Trust Statement */}
            <div className="mt-8 flex items-center gap-2.5 text-sm text-[#64748B]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#19C3B1]" />
              <span>{t.hero.trustStatement}</span>
            </div>
          </motion.div>

          {/* Right / End: Connected Systems Diagram */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <HeroAutomationDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
