"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  CheckCircle2,
  Database,
  Mail,
  Mic,
  Send,
  Workflow,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ProjectItem } from "@/lib/i18n";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

function ProjectSchematic({ id }: { id: string }) {
  if (id === "paint-pricing-ai") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0B1F3A]/[0.08] bg-[#0B1F3A] p-4 text-white">
        <div className="bg-editorial-grid-dark absolute inset-0 opacity-60" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
              RAG Catalog Pipeline
            </span>
            <span className="rounded border border-white/15 px-1.5 py-0.5 text-[9px] text-[#19C3B1]">
              Voice + Text
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="flex flex-col items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-center w-[29%]">
              <Mic className="h-4 w-4 text-[#19C3B1]" />
              <span className="text-[10px] font-medium text-slate-200 truncate w-full">
                Query
              </span>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#19C3B1]/30 via-[#19C3B1] to-[#19C3B1]/30" />
            <div className="flex flex-col items-center gap-1 rounded-lg border border-[#19C3B1]/50 bg-[#19C3B1]/15 px-2.5 py-2 text-center w-[31%]">
              <Bot className="h-4 w-4 text-[#19C3B1]" />
              <span className="text-[10px] font-semibold text-white truncate w-full">
                RAG Agent
              </span>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#19C3B1]/30 via-[#19C3B1] to-[#19C3B1]/30" />
            <div className="flex flex-col items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-center w-[29%]">
              <Database className="h-4 w-4 text-[#19C3B1]" />
              <span className="text-[10px] font-medium text-slate-200 truncate w-full">
                Pricing DB
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-1.5 text-[10px] text-slate-300">
            <span>Memory + Cost Calc</span>
            <span className="font-mono text-[#19C3B1]">SKU Lookup</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "lead-management-system") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0B1F3A]/[0.08] bg-[#F4F7F8] p-4">
        <div className="bg-editorial-grid absolute inset-0 opacity-80" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 text-[#0B1F3A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
              Lead Intake Pipeline
            </span>
            <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-semibold text-[#0B1F3A] border border-[#0B1F3A]/10">
              FastAPI + SQLite
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-2.5 shadow-xs">
              <div className="text-[9px] font-semibold uppercase text-[#64748B]">
                01 Ingest
              </div>
              <div className="mt-1 text-[11px] font-bold text-[#0B1F3A]">
                APIs
              </div>
            </div>
            <div className="rounded-lg border border-[#19C3B1]/50 bg-[#0B1F3A] p-2.5 text-white shadow-xs">
              <div className="text-[9px] font-semibold uppercase text-[#19C3B1]">
                02 Route
              </div>
              <div className="mt-1 text-[11px] font-bold">n8n Flow</div>
            </div>
            <div className="rounded-lg border border-[#0B1F3A]/10 bg-white p-2.5 shadow-xs">
              <div className="text-[9px] font-semibold uppercase text-[#64748B]">
                03 Store
              </div>
              <div className="mt-1 text-[11px] font-bold text-[#0B1F3A]">
                SQLite
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-[#0B1F3A]/[0.08] bg-white px-3 py-1.5 text-[10px] text-[#0B1F3A]">
            <span className="font-medium">Validation &amp; Team Alerts</span>
            <span className="font-semibold text-[#12A394]">Synced</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0B1F3A]/[0.08] bg-[#0B1F3A] p-4 text-white">
      <div className="bg-editorial-grid-dark absolute inset-0 opacity-60" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
            Booking Orchestration
          </span>
          <span className="rounded border border-white/15 px-1.5 py-0.5 text-[9px] text-[#19C3B1]">
            n8n + Supabase
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 my-auto">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-2 w-[30%]">
            <Calendar className="h-4 w-4 text-[#19C3B1]" />
            <span className="text-[10px] font-medium text-slate-200">
              Validate
            </span>
          </div>
          <div className="h-[1px] flex-1 bg-[#19C3B1]/50" />
          <div className="flex flex-col items-center gap-1 rounded-lg border border-[#19C3B1]/50 bg-[#19C3B1]/15 px-2 py-2 w-[30%]">
            <Workflow className="h-4 w-4 text-[#19C3B1]" />
            <span className="text-[10px] font-semibold text-white">
              Supabase
            </span>
          </div>
          <div className="h-[1px] flex-1 bg-[#19C3B1]/50" />
          <div className="flex flex-col items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-2 w-[30%]">
            <div className="flex items-center gap-1 text-[#19C3B1]">
              <Mail className="h-3.5 w-3.5" />
              <Send className="h-3.5 w-3.5" />
            </div>
            <span className="text-[10px] font-medium text-slate-200">
              Notify
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-1.5 text-[10px] text-slate-300">
          <span>Gmail Confirmation + Telegram Alert</span>
          <span className="text-[#19C3B1] font-medium">Auto</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { t, scrollToContactWithService } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative bg-[#F4F7F8] py-20 sm:py-28 border-t border-[#0B1F3A]/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          heading={t.projects.heading}
          description={t.projects.description}
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.projects.items.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#19C3B1]/60 hover:shadow-[0_18px_45px_-14px_rgba(11,31,58,0.12)]">
                <div>
                  <ProjectSchematic id={project.id} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#12A394]">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F3A]/10 bg-[#F4F7F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1F3A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#19C3B1]" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0B1F3A]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#0B1F3A]/[0.08] bg-[#F4F7F8] px-2.5 py-1 text-xs font-medium text-[#0B1F3A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0B1F3A]/[0.06]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group/btn inline-flex w-full items-center justify-between rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-all duration-200 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white cursor-pointer"
                  >
                    <span>{t.projects.viewProject}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#19C3B1] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 rtl:-scale-x-100" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Architecture Details Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90dvh] overscroll-contain overflow-y-auto rounded-2xl border border-[#0B1F3A]/12 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#12A394]">
                      {selectedProject.category}
                    </span>
                    <span className="rounded-full border border-[#0B1F3A]/12 bg-[#F4F7F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1F3A]">
                      {selectedProject.status}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.projects.closeModal}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0B1F3A]/12 text-[#0B1F3A] transition-colors hover:bg-[#F4F7F8] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectSchematic id={selectedProject.id} />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {t.projects.architectureLabel}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#0B1F3A]/90">
                    {selectedProject.architectureSummary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {t.projects.capabilitiesLabel}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm text-[#0B1F3A]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19C3B1]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#0B1F3A]/10 bg-[#F4F7F8] p-3.5 text-xs leading-relaxed text-[#64748B]">
                  {selectedProject.disclaimer}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#0B1F3A]/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-[#0B1F3A]/15 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F4F7F8] cursor-pointer"
                >
                  {t.projects.closeModal}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const serviceId = selectedProject.id === "paint-pricing-ai"
                      ? "ai-chatbots"
                      : "process-automation";
                    const fallbackService = t.services.items.find(
                      (service) => service.id === serviceId
                    )?.title ?? "Wasl AI";
                    setSelectedProject(null);
                    scrollToContactWithService(fallbackService);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2A4D] cursor-pointer"
                >
                  <span>{t.projects.requestSimilar}</span>
                  <ArrowRight className="h-4 w-4 text-[#19C3B1] rtl:rotate-180" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
