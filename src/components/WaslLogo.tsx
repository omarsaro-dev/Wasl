"use client";

import React from "react";
import { Language } from "@/lib/i18n";

interface WaslLogoProps {
  lang?: Language;
  size?: "sm" | "md" | "lg";
  surface?: "light" | "dark";
  className?: string;
}

/**
 * Renders the official Wasl logo assets untouched without recreating,
 * recoloring, or distorting the original artwork. Transparent padding around
 * the artwork is clipped cleanly via an overflow-hidden frame.
 */
export function WaslLogo({
  lang = "en",
  size = "md",
  surface = "light",
  className = "",
}: WaslLogoProps) {
  const heights = {
    sm: { en: 30, ar: 34 },
    md: { en: 36, ar: 40 },
    lg: { en: 44, ar: 48 },
  };

  const frameHeight = heights[size][lang];
  const frameWidth =
    lang === "en"
      ? Math.round(frameHeight * (1000 / 640))
      : Math.round(frameHeight * (1950 / 1050));

  const wrapperClasses =
    surface === "dark"
      ? "inline-flex items-center justify-center rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20"
      : "inline-flex items-center justify-center";

  return (
    <span className={`${wrapperClasses} ${className}`}>
      <span
        className="relative block overflow-hidden shrink-0"
        style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
      >
        {lang === "en" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/logos/wasl-logo-en.png"
            alt="Wasl Agency"
            draggable={false}
            className="absolute max-w-none select-none pointer-events-none"
            style={{
              width: "200%",
              height: "auto",
              left: "-50%",
              top: "-109.375%",
            }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/logos/wasl-logo-ar.png"
            alt="وكالة وصل"
            draggable={false}
            className="absolute max-w-none select-none pointer-events-none"
            style={{
              width: "122.05%",
              height: "auto",
              left: "-5.64%",
              top: "-60.95%",
            }}
          />
        )}
      </span>
    </span>
  );
}
