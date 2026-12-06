"use client";

import React from "react";
import { Mail } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { useLanguage } from "@/components/LanguageProvider";
import { WaslLogo } from "@/components/WaslLogo";

export function Footer() {
  const { lang, t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.solutions, href: "#solutions" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.about, href: "#why-wasl" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <WaslLogo lang={lang} size="md" surface="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footer.description}
            </p>
            <p className="text-xs font-semibold tracking-wide text-[#19C3B1]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-[#19C3B1]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.services.items.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("#services");
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-[#19C3B1]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.footer.connectTitle}
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:waslagency.eg@gmail.com"
                className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#19C3B1]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#19C3B1]" />
                <span className="truncate">waslagency.eg@gmail.com</span>
              </a>
              <a
                href="https://instagram.com/waslagency.eg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#19C3B1]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#19C3B1]" />
                <span dir="ltr">@waslagency.eg</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400">
          <p>
            © 2026 {t.footer.copyright}
          </p>
          <p>{t.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
