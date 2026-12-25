"use client";

import { instagram } from "@/lib/social";

import { useState } from "react";
import { ArrowRight, CalendarDays, ChartColumn, Clapperboard, Clock, MessagesSquare, UserRound } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const icons = [Clapperboard, Clock, MessagesSquare, UserRound, CalendarDays, ChartColumn];
const journey = {
  ar: [
    ["المحتوى", "فيديو قصير للعيادة", "لقطة لابتسامة، بعدها جولة في العيادة. نختم بسؤال «تحب تحجز كشف إمتى؟»", "راجع البوست"],
    ["الجدولة", "الأحد • ٦ مساءً", "بوست الفيديو جاهز للنشر على صفحة العيادة بعد موافقتك.", "شوف أول رسالة"],
    ["الرسائل", "منى بتسأل عن المواعيد", "«فيه كشف بكرة بعد الشغل؟»", "شوف المتابعة"],
    ["المتابعة", "رد مقترح لمنى", "«أهلًا يا منى، متاح بكرة ٦ أو ٧ بالليل. أنهي ميعاد يناسبك؟»", "شوف اختيار منى"],
    ["الحجز", "الإثنين • ٧ مساءً", "منى اختارت الساعة ٧. بعد تأكيد العيادة، الميعاد بيتسجّل في التقويم.", "افتح التقرير"],
    ["التقرير", "ملخص مبيعات اليوم", "٨ استفسارات، ٣ حجوزات، ودفعتين بإجمالي ١٬٠٠٠ جنيه. باقي ٥ عملاء للمتابعة.", "ابدأ من الأول"],
  ],
  en: [
    ["Content", "A short clinic video", "Open with a smile, tour the clinic, then ask “When would you like a checkup?”", "Review post"],
    ["Schedule", "Sunday • 6 pm", "The video is ready to go on the clinic page once you approve it.", "See first message"],
    ["Inbox", "Mona asks about slots", "“Can I book a checkup after work tomorrow?”", "See follow-up"],
    ["Follow-up", "Suggested reply", "“Hi Mona, we have 6 or 7 pm tomorrow. Which works for you?”", "See Mona’s choice"],
    ["Booking", "Monday • 7 pm", "Mona chose 7 pm. Once the clinic confirms, the visit goes on the calendar.", "Open report"],
    ["Report", "Daily sales summary", "8 inquiries, 3 bookings and 2 payments totaling EGP 1,000. 5 leads still need follow-up.", "Start over"],
  ],
};

export function HeroSection() {
  const { lang, scrollToContactWithService } = useLanguage();
  const ar = lang === "ar";
  const [index, select] = useState(0);
  const steps = journey[lang];
  const [, title, text, next] = steps[index];
  const Icon = icons[index];

  return (
    <section id="home" className="bg-editorial-grid bg-white pt-28 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <span className="text-lg font-bold text-[#0B7A7A]" dir="ltr">Wasl AI</span>
          <h1 className="mt-4 text-4xl font-bold leading-[1.4] text-[#0F172A] sm:text-5xl xl:text-6xl">
            {ar ? "من أول بوست" : "From first post"}<br />
            <span className="text-[#0B7A7A]">{ar ? "لحد تأكيد الحجز" : "to booked visit"}</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            {ar ? "وصل بيساعدك تجهّز محتوى وفيديوهات، تجدول النشر، وترد على العملاء بلهجتك وتتابع الحجوزات. وفي آخر اليوم تشوف مبيعاتك ومين محتاج رد." : "Plan posts and videos, schedule publishing, reply in your brand’s voice, and follow up on bookings. End the day with sales totals and a clear list of customers to contact."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => scrollToContactWithService("Wasl AI")} className="cursor-pointer rounded-xl bg-[#0F172A] px-6 py-4 font-bold text-white hover:bg-[#0B7A7A]">
              {ar ? "اطلب ديمو لنشاطك" : "Request a demo"}
            </button>
            <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-teal-700 px-4 py-3 font-semibold text-teal-800 hover:bg-teal-50">
              {ar ? "راسلنا على إنستجرام" : "Message us on Instagram"} <bdi dir="ltr">{instagram.handle}</bdi>
            </a>
            <a href="#services" className="font-semibold underline underline-offset-4">{ar ? "كل خدمات وصل" : "All services"}</a>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            {ar ? "اشتراك مقترح " : "Proposed plan "}
            <strong className="text-[#0B7A7A]">{ar ? "١٬٥٠٠ جنيه شهريًا" : "EGP 1,500/month"}</strong>
            <br />{ar ? "بنحدد القنوات والتكلفة النهائية بعد مراجعة احتياجاتك." : "Channels and final pricing depend on your setup."}
          </p>
        </div>
        <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold">{ar ? "جرّب رحلة عميلة في عيادة" : "Explore a clinic visit"}</h2>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-2 text-xs">{ar ? "مثال توضيحي" : "Sample data"}</span>
          </div>
          <div className="my-5 grid grid-cols-3 gap-2">
            {steps.map(([label], i) => {
              const SymbolIcon = icons[i];
              return (
                <button type="button" key={i} aria-pressed={index === i} onClick={() => select(i)}
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-slate-200 py-3 text-xs font-semibold hover:border-teal-700 aria-pressed:border-teal-700 aria-pressed:bg-teal-50 aria-pressed:text-teal-800 sm:text-sm">
                  <SymbolIcon size={20} aria-hidden />{label}
                </button>
              );
            })}
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <div aria-live="polite" aria-atomic="true" className="min-h-44">
              <div className="flex items-center justify-between text-teal-700"><Icon aria-hidden /><b dir="ltr">{index + 1} / 6</b></div>
              <h3 className="my-3 text-xl font-bold">{title}</h3>
              <p className="leading-7 text-slate-600">{text}</p>
            </div>
            <button type="button" onClick={() => select((index + 1) % steps.length)} className="mt-3 flex cursor-pointer items-center gap-3 font-bold text-teal-800">
              {next}<ArrowRight size={18} className="rtl:rotate-180" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
