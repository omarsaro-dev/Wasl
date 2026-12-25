"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

function ServiceCustomIcon({ id }: { id: string }) {
  switch (id) {
    case "ai-automation":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
          <rect
            x="4"
            y="6"
            width="8"
            height="8"
            rx="2"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
          <rect
            x="20"
            y="18"
            width="8"
            height="8"
            rx="2"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
          <path
            d="M12 10H18C19.6569 10 21 11.3431 21 13V18"
            stroke="#19C3B1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="8" r="2.5" fill="#19C3B1" />
        </svg>
      );
    case "ai-chatbots":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
          <path
            d="M6 9C6 7.34315 7.34315 6 9 6H23C24.6569 6 26 7.34315 26 9V19C26 20.6569 24.6569 22 23 22H13L8 26V22H9C7.34315 22 6 20.6569 6 19V9Z"
            stroke="#0B1F3A"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="14" r="1.5" fill="#19C3B1" />
          <circle cx="16" cy="14" r="1.5" fill="#19C3B1" />
          <circle cx="20" cy="14" r="1.5" fill="#19C3B1" />
        </svg>
      );
    case "process-automation":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
          <circle cx="8" cy="16" r="3" stroke="#0B1F3A" strokeWidth="1.75" />
          <circle cx="24" cy="9" r="3" stroke="#0B1F3A" strokeWidth="1.75" />
          <circle cx="24" cy="23" r="3" fill="#19C3B1" />
          <path
            d="M11 15L21 10M11 17L21 22"
            stroke="#0B1F3A"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
          <rect
            x="5"
            y="5"
            width="9"
            height="9"
            rx="2"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
          <rect
            x="18"
            y="18"
            width="9"
            height="9"
            rx="2"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
          <path
            d="M14 9.5H20.5C21.6046 9.5 22.5 10.3954 22.5 11.5V18"
            stroke="#19C3B1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 22.5H11.5C10.3954 22.5 9.5 21.6046 9.5 20.5V14"
            stroke="#0B1F3A"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="2.5 2.5"
          />
        </svg>
      );
  }
}

export function ServicesSection() {
  const { t, scrollToContactWithService } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative bg-[#F4F7F8] py-20 sm:py-28 border-t border-[#0B1F3A]/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.services.eyebrow}
          heading={t.services.heading}
          description={t.services.description}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.services.items.map((service, index) => {
            const isExpanded = expandedId === service.id;
            return (
              <Reveal key={service.id} delay={index * 0.06}>
                <article id={service.id} className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-7 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#19C3B1]/60 hover:shadow-[0_16px_40px_-12px_rgba(11,31,58,0.1)]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0B1F3A]/[0.08] bg-[#F4F7F8] transition-colors duration-300 group-hover:border-[#19C3B1]/40 group-hover:bg-[#19C3B1]/[0.08]">
                        <ServiceCustomIcon id={service.id} />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-[#64748B]/70">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1F3A]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64748B]">
                      {service.shortDesc}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-[#0B1F3A]/[0.08] pt-5 space-y-4">
                            <p className="text-sm leading-relaxed text-[#0B1F3A]/85">
                              {service.details}
                            </p>

                            <div>
                              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                                {t.services.useCasesLabel}
                              </div>
                              <ul className="space-y-1.5">
                                {service.useCases.map((uc) => (
                                  <li
                                    key={uc}
                                    className="flex items-start gap-2 text-sm text-[#0B1F3A]"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#19C3B1]" />
                                    <span>{uc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {service.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-md border border-[#0B1F3A]/10 bg-[#F4F7F8] px-2.5 py-1 text-xs font-medium text-[#0B1F3A]"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0B1F3A]/[0.06]">
                    <button
                      type="button"
                      onClick={() => toggleExpand(service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#12A394] cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? t.services.showLess
                          : t.services.learnMore}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#19C3B1] transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToContactWithService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:text-[#0B1F3A] cursor-pointer"
                    >
                      <span>{t.services.discussCta}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#19C3B1] rtl:rotate-180" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
