"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="relative bg-white py-20 sm:py-28 border-t border-[#0B1F3A]/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.process.eyebrow}
          heading={t.process.heading}
          description={t.process.description}
        />

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 inset-x-12 h-[1.5px] bg-[#0B1F3A]/10"
          >
            <div className="h-full w-3/4 bg-gradient-to-r from-[#19C3B1] via-[#19C3B1]/50 to-transparent rtl:bg-gradient-to-l" />
          </div>

          {/* Mobile vertical connector line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 start-6 w-[1.5px] bg-gradient-to-b from-[#19C3B1] via-[#19C3B1]/40 to-[#0B1F3A]/10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {t.process.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08}>
                <div className="relative flex lg:flex-col items-start gap-5 lg:gap-6">
                  {/* Step Node Marker */}
                  <div className="relative z-10 flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-2xl border border-[#0B1F3A]/12 bg-white shadow-sm">
                    <span className="text-sm lg:text-base font-bold tabular-nums text-[#0B1F3A]">
                      {step.number}
                    </span>
                    <span className="absolute -bottom-1 -end-1 h-3 w-3 rounded-full border-2 border-white bg-[#19C3B1]" />
                  </div>

                  {/* Step Content */}
                  <div className="pt-1 lg:pt-0 rounded-2xl lg:border lg:border-[#0B1F3A]/[0.07] lg:bg-[#F4F7F8]/60 lg:p-6 w-full transition-colors duration-200 lg:hover:border-[#19C3B1]/50 lg:hover:bg-white">
                    <div className="text-xs font-semibold tracking-wider uppercase text-[#12A394]">
                      {step.number}
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#0B1F3A]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
