"use client";

import React from "react";
import { ArrowRight, CalendarCheck2, Headphones, Inbox } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function SolutionsSection() {
  const { t } = useLanguage();

  const iconForSolution = (id: string) => {
    switch (id) {
      case "smart-support":
        return <Headphones className="h-5 w-5 text-[#19C3B1]" />;
      case "lead-management":
        return <Inbox className="h-5 w-5 text-[#19C3B1]" />;
      default:
        return <CalendarCheck2 className="h-5 w-5 text-[#19C3B1]" />;
    }
  };

  return (
    <section
      id="solutions"
      className="relative bg-white py-20 sm:py-28 border-t border-[#0B1F3A]/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.solutions.eyebrow}
          heading={t.solutions.heading}
          description={t.solutions.description}
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.solutions.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#19C3B1]/60 hover:shadow-[0_16px_40px_-14px_rgba(11,31,58,0.1)]">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                      {iconForSolution(item.id)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-[#0B1F3A]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                    {item.summary}
                  </p>

                  {/* Problem vs Solution Blocks */}
                  <div className="mt-6 space-y-3.5">
                    <div className="rounded-xl border border-[#0B1F3A]/[0.07] bg-[#F4F7F8] p-4">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        {item.problemLabel}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0B1F3A]/85">
                        {item.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#19C3B1]/30 bg-[#19C3B1]/[0.06] p-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#12A394]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
                        <span>{item.solutionLabel}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0B1F3A]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mini Flow Pill Strip */}
                <div className="mt-6 pt-4 border-t border-[#0B1F3A]/[0.06] flex flex-wrap items-center gap-1.5">
                  {item.flowSteps.map((step, sIdx) => (
                    <React.Fragment key={step}>
                      <span className="rounded-md bg-[#F4F7F8] px-2.5 py-1 text-[11px] font-semibold text-[#0B1F3A]">
                        {step}
                      </span>
                      {sIdx < item.flowSteps.length - 1 ? (
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#19C3B1] rtl:rotate-180" />
                      ) : null}
                    </React.Fragment>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
