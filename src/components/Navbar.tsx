"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { WaslLogo } from "@/components/WaslLogo";

const NAV_IDS = [
  "home",
  "services",
  "solutions",
  "projects",
  "why-wasl",
  "contact",
] as const;

export function Navbar() {
  const { lang, t, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  const navLinks = [
    { id: "home", label: t.nav.home, href: "#home" },
    { id: "services", label: t.nav.services, href: "#services" },
    { id: "solutions", label: t.nav.solutions, href: "#solutions" },
    { id: "projects", label: t.nav.projects, href: "#projects" },
    { id: "why-wasl", label: t.nav.about, href: "#why-wasl" },
    { id: "contact", label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-md border-b border-[#0B1F3A]/[0.08] shadow-[0_4px_24px_rgba(11,31,58,0.05)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          {/* Left / Start: Official Wasl Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="relative z-10 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19C3B1] rounded-md"
            aria-label={t.brand.name}
          >
            <WaslLogo lang={lang} size="md" surface="light" />
          </a>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-[#0B1F3A]/[0.07] bg-white/80 backdrop-blur-sm px-2 py-1.5 shadow-[0_1px_4px_rgba(11,31,58,0.03)]">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 block ${
                      isActive
                        ? "text-[#0B1F3A] bg-[#F4F7F8]"
                        : "text-[#64748B] hover:text-[#0B1F3A]"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <span className="absolute bottom-0.5 inset-x-4 h-[2px] rounded-full bg-[#19C3B1]" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right / End: Language Switcher + Let's Talk CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-all hover:border-[#19C3B1] hover:text-[#12A394] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#19C3B1]" />
              <span>{lang === "en" ? "EN / عربي" : "عربي / EN"}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0F2A4D] hover:shadow-[0_6px_20px_rgba(11,31,58,0.18)]"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="h-4 w-4 text-[#19C3B1] transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
              }
              className="inline-flex items-center gap-1 rounded-full border border-[#0B1F3A]/12 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#19C3B1]" />
              <span>{t.nav.switchLang}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F3A]/12 bg-white text-[#0B1F3A] transition-colors hover:border-[#19C3B1] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#0B1F3A] text-white lg:hidden flex flex-col justify-between px-6 pt-24 pb-10 overflow-y-auto"
          >
            <div className="bg-editorial-grid-dark absolute inset-0 pointer-events-none opacity-60" />

            <div className="relative z-10 flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.25 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`flex items-center justify-between border-b border-white/10 py-4 text-2xl font-semibold tracking-tight transition-colors ${
                    activeId === link.id
                      ? "text-[#19C3B1]"
                      : "text-white/90 hover:text-[#19C3B1]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-5 w-5 opacity-60 rtl:rotate-180" />
                </motion.a>
              ))}
            </div>

            <div className="relative z-10 mt-8 space-y-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#contact");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#19C3B1] px-6 py-4 text-base font-semibold text-[#0B1F3A] transition-transform active:scale-[0.99]"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
              <p className="text-center text-xs text-slate-400">
                {t.brand.tagline}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
