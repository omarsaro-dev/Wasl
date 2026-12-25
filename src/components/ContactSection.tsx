"use client";

import { instagram } from "@/lib/social";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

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
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  service: string;
  message: string;
}

type SubmitStatus =
  | "idle"
  | "submitting"
  | "success"
  | "unconfigured"
  | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { lang, t, selectedService, setSelectedService } = useLanguage();
  const [form, setForm] = useState<Omit<FormState, "service">>({
    fullName: "",
    businessName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [manualCopy, setManualCopy] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = t.contact.form.validation.fullNameRequired;
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = t.contact.form.validation.emailInvalid;
    }
    if (!selectedService.trim()) {
      nextErrors.service = t.contact.form.validation.serviceRequired;
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = t.contact.form.validation.messageShort;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting" || !validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service: selectedService, lang }),
      });

      const data = (await res.json()) as { ok?: boolean; code?: string };

      if (res.ok && data.ok) {
        setStatus("success");
        return;
      }

      if (res.status === 503 && data.code === "BACKEND_NOT_CONFIGURED") {
        setStatus("unconfigured");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const buildSummaryText = () =>
    [
      `${t.contact.form.fullName}: ${form.fullName}`,
      `${t.contact.form.businessName}: ${form.businessName || "-"}`,
      `${t.contact.form.email}: ${form.email}`,
      `${t.contact.form.service}: ${selectedService}`,
      "",
      `${t.contact.form.message}:`,
      form.message,
    ].join("\n");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Wasl AI] ${selectedService} — ${form.fullName}`
    );
    const body = encodeURIComponent(buildSummaryText());
    return `mailto:waslagency.eg@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setManualCopy(true);
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      businessName: "",
      email: "",
      message: "",
    });
    setSelectedService("");
    setManualCopy(false);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F4F7F8] py-20 sm:py-28 border-t border-[#0B1F3A]/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left / Start: Copy & Direct Contact Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t.contact.eyebrow}
              heading={t.contact.heading}
              description={t.contact.supportingText}
            />

            <Reveal delay={0.12} className="mt-10 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                {t.contact.directTitle}
              </div>

              <a
                href="mailto:waslagency.eg@gmail.com"
                className="group flex items-center justify-between rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-4 transition-all duration-200 hover:border-[#19C3B1]/60 hover:shadow-sm"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#19C3B1]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#64748B]">
                      {t.contact.emailLabel}
                    </div>
                    <div dir="ltr" className="text-sm font-semibold text-[#0B1F3A] [overflow-wrap:anywhere]">
                      waslagency.eg@gmail.com
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#19C3B1]" />
              </a>

              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-4 transition-all duration-200 hover:border-[#19C3B1]/60 hover:shadow-sm"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#19C3B1]">
                    <InstagramIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#64748B]">
                      {t.contact.instagramLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#0B1F3A] truncate" dir="ltr">
                      {instagram.handle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#19C3B1]" />
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[#0B1F3A]/[0.07] bg-white/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F8] text-[#0B1F3A]">
                  <MapPin className="h-4 w-4 text-[#19C3B1]" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#64748B]">
                    {t.contact.locationLabel}
                  </div>
                  <div className="text-sm font-semibold text-[#0B1F3A]">
                    {t.contact.locationValue}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right / End: Conversion Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#0B1F3A]/[0.09] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(11,31,58,0.08)]">
                {status === "success" ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#19C3B1]/15 text-[#12A394]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B1F3A]">
                      {t.contact.form.successTitle}
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#64748B]">
                      {t.contact.form.successMessage}
                    </p>
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-full border border-[#0B1F3A]/15 px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F4F7F8] cursor-pointer"
                      >
                        {t.contact.form.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form aria-busy={status === "submitting"} onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2"
                        >
                          {t.contact.form.fullName} *
                        </label>
                        <input
                          id="contact-fullName" autoComplete="name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) {
                              setErrors({ ...errors, fullName: undefined });
                            }
                          }}
                          placeholder={t.contact.form.fullNamePlaceholder}
                          className={`w-full rounded-xl border bg-[#F4F7F8]/60 px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/60 outline-none transition-colors focus:bg-white ${
                            errors.fullName
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#0B1F3A]/12 focus:border-[#19C3B1]"
                          }`}
                        />
                        {errors.fullName ? (
                          <p className="mt-1.5 text-xs text-red-600">
                            {errors.fullName}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-businessName"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2"
                        >
                          {t.contact.form.businessName}
                        </label>
                        <input
                          id="contact-businessName" autoComplete="organization"
                          type="text"
                          value={form.businessName}
                          onChange={(e) =>
                            setForm({ ...form, businessName: e.target.value })
                          }
                          placeholder={t.contact.form.businessNamePlaceholder}
                          className="w-full rounded-xl border border-[#0B1F3A]/12 bg-[#F4F7F8]/60 px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/60 outline-none transition-colors focus:border-[#19C3B1] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2"
                        >
                          {t.contact.form.email} *
                        </label>
                        <input
                          id="contact-email"
                          type="email" dir="ltr" autoComplete="email"
                          dir="ltr"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) {
                              setErrors({ ...errors, email: undefined });
                            }
                          }}
                          placeholder={t.contact.form.emailPlaceholder}
                          className={`w-full rounded-xl border bg-[#F4F7F8]/60 px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/60 outline-none transition-colors focus:bg-white ${
                            errors.email
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#0B1F3A]/12 focus:border-[#19C3B1]"
                          }`}
                        />
                        {errors.email ? (
                          <p className="mt-1.5 text-xs text-red-600">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2"
                        >
                          {t.contact.form.service} *
                        </label>
                        <select
                          id="contact-service"
                          value={selectedService}
                          onChange={(e) => {
                            setSelectedService(e.target.value);
                            if (errors.service) {
                              setErrors({ ...errors, service: undefined });
                            }
                          }}
                          className={`w-full rounded-xl border bg-[#F4F7F8]/60 px-4 py-3 text-sm text-[#0B1F3A] outline-none transition-colors focus:bg-white ${
                            errors.service
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#0B1F3A]/12 focus:border-[#19C3B1]"
                          }`}
                        >
                          <option value="">
                            {t.contact.form.servicePlaceholder}
                          </option>
                          {t.contact.form.serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.service && !selectedService ? (
                          <p className="mt-1.5 text-xs text-red-600">
                            {errors.service}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F3A] mb-2"
                      >
                        {t.contact.form.message} *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) {
                            setErrors({ ...errors, message: undefined });
                          }
                        }}
                        placeholder={t.contact.form.messagePlaceholder}
                        className={`w-full rounded-xl border bg-[#F4F7F8]/60 px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#64748B]/60 outline-none transition-colors focus:bg-white resize-y ${
                          errors.message
                            ? "border-red-500 focus:border-red-500"
                            : "border-[#0B1F3A]/12 focus:border-[#19C3B1]"
                        }`}
                      />
                      {errors.message ? (
                        <p className="mt-1.5 text-xs text-red-600">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {/* Honest unconfigured backend notice with real mailto + copy fallback */}
                    {status === "unconfigured" || status === "error" ? (
                      <div role="status" className="rounded-xl border border-[#0B1F3A]/15 bg-[#F4F7F8] p-4 space-y-3">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="h-5 w-5 shrink-0 text-[#12A394] mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-[#0B1F3A]">
                              {status === "error" ? t.contact.form.errorTitle : t.contact.form.unconfiguredTitle}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                              {status === "error" ? t.contact.form.errorMessage : t.contact.form.unconfiguredMessage}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2.5 pt-1">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F2A4D]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#19C3B1]" />
                            <span>{t.contact.form.openEmailApp}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#0B1F3A]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:border-[#19C3B1] cursor-pointer"
                          >
                            <Copy className="h-3.5 w-3.5 text-[#19C3B1]" />
                            <span>
                              {copied
                                ? t.contact.form.copied
                                : t.contact.form.copyMessage}
                            </span>
                          </button>
                        </div>
                        {manualCopy && (
                          <textarea readOnly rows={6} dir="auto" aria-label={t.contact.form.copyMessage}
                            onFocus={(event) => event.currentTarget.select()}
                            className="w-full rounded-lg bg-white p-3" value={buildSummaryText()} />
                        )}
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B1F3A] px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-[#0F2A4D] hover:shadow-[0_10px_28px_rgba(11,31,58,0.2)] disabled:opacity-60 cursor-pointer"
                    >
                      <span>
                        {status === "submitting"
                          ? t.contact.form.submitting
                          : t.contact.form.submit}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#19C3B1] transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
