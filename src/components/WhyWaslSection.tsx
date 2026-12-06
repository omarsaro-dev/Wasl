"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function WhyWaslSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-wasl"
      className="relative overflow-hidden bg-[#0B1F3A] py-20 sm:py-28 text-white"
    >
      <div className="bg-editorial-grid-dark absolute inset-0 pointer-events-none opacity-65" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/3 h-[420px] w-[420px] rounded-full bg-[#19C3B1]/[0.12] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left / Start Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t.whyWasl.eyebrow}
              heading={t.whyWasl.heading}
              description={t.whyWasl.description}
              theme="dark"
            />

            <Reveal delay={0.14} className="mt-8">
              <div className="rounded-2xl border border-[#19C3B1]/30 bg-white/[0.04] p-6 backdrop-blur-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#19C3B1]">
                  <Sparkles className="h-4 w-4" />
                  <span>{t.brand.positioning}</span>
                </div>
                <p className="mt-3 text-lg sm:text-xl font-semibold leading-snug text-white">
                  &ldquo;{t.whyWasl.coreMessage}&rdquo;
                </p>
                <p className="mt-2 text-xs font-medium text-slate-400">
                  {t.brand.name} · {t.brand.location}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right / End Column: 5 Practical Principles */}
          <div className="lg:col-span-7 space-y-4">
            {t.whyWasl.items.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 transition-all duration-200 hover:border-[#19C3B1]/50 hover:bg-white/[0.06]">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#19C3B1]/15 text-[#19C3B1] ring-1 ring-[#19C3B1]/35">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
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
