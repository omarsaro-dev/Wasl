"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Database,
  Layers,
  MessageSquare,
  Workflow,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

type NodeKey = "messages" | "ai" | "workflows" | "database" | "apps";

export function HeroAutomationDiagram() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeNode, setActiveNode] = useState<NodeKey>("ai");

  const nodes: Record<
    NodeKey,
    {
      title: string;
      subtitle: string;
      detail: string;
      icon: React.ReactNode;
      posClass: string;
      isCore?: boolean;
    }
  > = {
    messages: {
      ...t.hero.diagram.nodes.messages,
      icon: <MessageSquare className="h-4 w-4" />,
      posClass: "top-5 start-4 sm:top-6 sm:start-6",
    },
    database: {
      ...t.hero.diagram.nodes.database,
      icon: <Database className="h-4 w-4" />,
      posClass: "top-5 end-4 sm:top-6 sm:end-6",
    },
    ai: {
      ...t.hero.diagram.nodes.ai,
      icon: <Bot className="h-5 w-5" />,
      posClass:
        "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
      isCore: true,
    },
    workflows: {
      ...t.hero.diagram.nodes.workflows,
      icon: <Workflow className="h-4 w-4" />,
      posClass: "bottom-5 start-4 sm:bottom-6 sm:start-6",
    },
    apps: {
      ...t.hero.diagram.nodes.apps,
      icon: <Layers className="h-4 w-4" />,
      posClass: "bottom-5 end-4 sm:bottom-6 sm:end-6",
    },
  };

  const activeInfo = nodes[activeNode];

  return (
    <div className="relative rounded-2xl border border-[#0B1F3A]/10 bg-white/95 p-4 sm:p-5 shadow-[0_20px_60px_-15px_rgba(11,31,58,0.12)] backdrop-blur-sm">
      {/* Top Window Chrome Bar */}
      <div className="flex items-center justify-between border-b border-[#0B1F3A]/[0.07] pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#19C3B1]" />
          <span className="text-xs font-semibold tracking-wide text-[#0B1F3A]">
            {t.hero.diagram.badge}
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F7F8] px-2.5 py-1 text-[11px] font-medium text-[#64748B]">
          <span className="relative flex h-1.5 w-1.5">
            {!prefersReduced ? (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#19C3B1] opacity-75" />
            ) : null}
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#19C3B1]" />
          </span>
          <span>{t.hero.diagram.status}</span>
        </div>
      </div>

      {/* Connected System Graph Canvas */}
      <div className="relative h-[320px] sm:h-[360px] w-full rounded-xl border border-[#0B1F3A]/[0.06] bg-[#F4F7F8]/75 overflow-hidden">
        {/* Subtle technical grid */}
        <div className="bg-editorial-grid absolute inset-0 opacity-75" />

        {/* Soft center radial turquoise glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#19C3B1]/15 blur-3xl"
        />

        {/* Animated SVG Connection Lines */}
        <svg
          viewBox="0 0 500 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          <defs>
            <linearGradient id="waslLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B1F3A" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#19C3B1" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Base structural connections from corners to central AI hub (250, 180) */}
          <path
            d="M 105 68 C 165 68, 175 180, 250 180"
            fill="none"
            stroke="url(#waslLineGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M 395 68 C 335 68, 325 180, 250 180"
            fill="none"
            stroke="url(#waslLineGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M 105 292 C 165 292, 175 180, 250 180"
            fill="none"
            stroke="url(#waslLineGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M 395 292 C 335 292, 325 180, 250 180"
            fill="none"
            stroke="url(#waslLineGrad)"
            strokeWidth="1.5"
          />
          {/* Horizontal cross-links */}
          <path
            d="M 110 295 L 390 295"
            fill="none"
            stroke="#0B1F3A"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Travelling animated turquoise signal pulses */}
          {!prefersReduced ? (
            <>
              <motion.path
                d="M 105 68 C 165 68, 175 180, 250 180"
                fill="none"
                stroke="#19C3B1"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 140"
                animate={{ strokeDashoffset: [158, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 250 180 C 325 180, 335 68, 395 68"
                fill="none"
                stroke="#19C3B1"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 140"
                animate={{ strokeDashoffset: [158, 0] }}
                transition={{
                  duration: 2.8,
                  delay: 0.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.path
                d="M 250 180 C 175 180, 165 292, 105 292"
                fill="none"
                stroke="#19C3B1"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 140"
                animate={{ strokeDashoffset: [158, 0] }}
                transition={{
                  duration: 2.7,
                  delay: 1.1,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.path
                d="M 250 180 C 325 180, 335 292, 395 292"
                fill="none"
                stroke="#19C3B1"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 140"
                animate={{ strokeDashoffset: [158, 0] }}
                transition={{
                  duration: 2.9,
                  delay: 1.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </>
          ) : null}
        </svg>

        {/* Interactive System Nodes */}
        {(Object.keys(nodes) as NodeKey[]).map((key) => {
          const item = nodes[key];
          const isSelected = activeNode === key;

          if (item.isCore) {
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveNode(key)}
                onMouseEnter={() => setActiveNode(key)}
                className={`absolute ${item.posClass} z-20 flex flex-col items-center gap-1.5 rounded-2xl border px-4 py-3 text-center transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[#19C3B1] bg-[#0B1F3A] text-white shadow-[0_0_30px_rgba(25,195,177,0.3)] scale-[1.03]"
                    : "border-[#0B1F3A]/20 bg-[#0B1F3A] text-white hover:border-[#19C3B1]/70"
                }`}
              >
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#19C3B1]/15 text-[#19C3B1] ring-1 ring-[#19C3B1]/40">
                  {item.icon}
                </span>
                <div>
                  <div className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                    {item.title}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-300 whitespace-nowrap">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          }

          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveNode(key)}
              onMouseEnter={() => setActiveNode(key)}
              className={`absolute ${item.posClass} z-10 flex items-center gap-2.5 rounded-xl border bg-white/95 px-3 py-2.5 text-start transition-all duration-200 max-w-[46%] sm:max-w-[228px] cursor-pointer ${
                isSelected
                  ? "border-[#19C3B1] shadow-[0_8px_24px_rgba(25,195,177,0.18)] ring-1 ring-[#19C3B1]/30"
                  : "border-[#0B1F3A]/10 shadow-sm hover:border-[#0B1F3A]/25"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  isSelected
                    ? "bg-[#19C3B1] text-[#0B1F3A]"
                    : "bg-[#F4F7F8] text-[#0B1F3A]"
                }`}
              >
                {item.icon}
              </span>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold leading-tight text-[#0B1F3A]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[10px] leading-tight text-[#64748B] truncate">
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Node Readout Strip */}
      <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#0B1F3A]/[0.06] bg-[#F4F7F8] px-3.5 py-2.5">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <span className="mt-1 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-[#19C3B1]" />
          <p className="text-xs text-[#0B1F3A] leading-relaxed">
            <span className="font-semibold">{activeInfo.title}:</span>{" "}
            <span className="text-[#64748B]">{activeInfo.detail}</span>
          </p>
        </div>
        <span className="text-[10px] font-medium text-[#64748B] shrink-0 hidden sm:inline">
          {t.hero.diagram.hint}
        </span>
      </div>
    </div>
  );
}
