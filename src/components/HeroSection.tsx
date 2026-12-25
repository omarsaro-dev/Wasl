"use client";

import { useState } from "react";
import { ArrowRight, Bot, CheckCheck, RotateCcw, ShoppingBag, CalendarDays } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { instagram } from "@/lib/social";

type Scene = { question: string; reply: string; choices: string[] };
type Scenario = "shop" | "clinic";

function conversations(ar: boolean): Record<Scenario, Scene[]> {
  return ar ? {
    shop: [
      { question: "الشنطة دي بكام؟", reply: "بـ ٦٥٠ جنيه. تحبّي تشوفي الأسود ولا البيج؟", choices: ["الأسود", "البيج"] },
      { question: "", reply: "متاح دلوقتي. تحبّي تعرفي تكلفة الشحن؟", choices: ["الشحن للمعادي بكام؟", "الشحن لسموحة بكام؟"] },
      { question: "", reply: "", choices: ["ممكن أكلم حد من الفريق؟"] },
      { question: "", reply: "طبعًا، هحوّل سؤالك لفريق المتجر ومعاه تفاصيل اختيارك.", choices: [] },
    ],
    clinic: [
      { question: "فيه كشف بكرة بعد الشغل؟", reply: "أهلًا يا منى، متاح الساعة ٦ أو ٧ بالليل. أنهي ميعاد يناسبك؟", choices: ["الساعة ٦", "الساعة ٧"] },
      { question: "", reply: "تمام، أبعت طلب الحجز للعيادة عشان تأكّد الميعاد؟", choices: ["أيوه، ابعت الطلب"] },
      { question: "", reply: "طلبك وصل للعيادة. هنبعتلك رسالة أول ما الفريق يأكّد الميعاد.", choices: [] },
    ],
  } : {
    shop: [
      { question: "How much is this bag?", reply: "It’s EGP 650. Would you like to see it in black or beige?", choices: ["Black", "Beige"] },
      { question: "", reply: "It’s in stock. Would you like to check delivery fees?", choices: ["Delivery to Maadi?", "Delivery to Smouha?"] },
      { question: "", reply: "", choices: ["Can I speak to the team?"] },
      { question: "", reply: "Of course. I’ll pass your question and your choices to the store team.", choices: [] },
    ],
    clinic: [
      { question: "Any appointments tomorrow after work?", reply: "Hi Mona! We have 6 or 7 pm. Which works better?", choices: ["6 pm", "7 pm"] },
      { question: "", reply: "Should I send your appointment request to the clinic for confirmation?", choices: ["Yes, send the request"] },
      { question: "", reply: "The clinic received your request. We’ll message you once the team confirms your time.", choices: [] },
    ],
  };
}

function ChatDemo({ ar }: { ar: boolean }) {
  const [mode, setMode] = useState<Scenario>("shop");
  const [answers, setAnswers] = useState<number[]>([]);
  const script = conversations(ar)[mode];
  const step = answers.length;
  const scene = script[step];
  const choice = (i: number) => script[i].choices[answers[i]];
  const question = step ? choice(step - 1) : scene.question;
  let reply = scene.reply;
  if (mode === "shop" && step === 2) {
    reply = answers[1] === 0
      ? (ar ? "الشحن للمعادي ٦٠ جنيه. الإجمالي ٧١٠ جنيه." : "Delivery to Maadi is EGP 60. Total: EGP 710.")
      : (ar ? "الشحن لسموحة ٨٠ جنيه. الإجمالي ٧٣٠ جنيه." : "Delivery to Smouha is EGP 80. Total: EGP 730.");
  }
  return (
    <div className="min-w-0 rounded-[28px] border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="text-base font-bold sm:text-lg">{ar ? "جرّب المحادثة" : "Try the chat"}</h2>
        <span className="text-xs text-slate-600">{ar ? "مثال توضيحي" : "Sample data"}</span>
      </div>
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1">
        {(["shop", "clinic"] as const).map((key) => {
          const Icon = key === "shop" ? ShoppingBag : CalendarDays;
          return (
            <button type="button" key={key} aria-pressed={mode === key}
              onClick={() => { setMode(key); setAnswers([]); }}
              className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-bold text-slate-600 aria-pressed:bg-[#0F172A] aria-pressed:text-white">
              <Icon size={18} aria-hidden />
              {key === "shop" ? (ar ? "متجر" : "Shop") : (ar ? "عيادة" : "Clinic")}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex items-center gap-2 border-b border-slate-100 pb-4">
        <span className="rounded-full bg-teal-50 p-2 text-teal-800"><Bot size={22} aria-hidden /></span>
        <b dir="ltr" className="text-sm">Wasl AI</b>
        <button type="button" onClick={() => setAnswers([])} className="ms-auto flex min-h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold text-teal-800">
          <RotateCcw size={15} aria-hidden />{ar ? "من الأول" : "Restart"}
        </button>
      </div>
      <div role="status" aria-atomic="true" className="flex min-h-52 flex-col gap-3 py-5 text-base leading-7">
        <div key={mode + step} className="wasl-turn flex flex-col gap-3">
          <p className="max-w-[88%] self-start rounded-2xl rounded-ss-sm bg-slate-100 px-4 py-2.5">{question}</p>
          <div className="max-w-[92%] self-end rounded-2xl rounded-se-sm bg-teal-50 px-4 py-3 text-[#0F172A]">
            <p>{reply}</p>
            <CheckCheck size={17} aria-hidden className="ms-auto mt-1 text-teal-700" />
          </div>
          {step > 0 && <span className="text-xs font-semibold text-slate-600">{mode === "shop" ? (ar ? "اللون" : "Color") : (ar ? "الموعد المطلوب" : "Requested time")} · {choice(0)}</span>}
        </div>
      </div>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-3 text-sm text-slate-600">{scene.choices.length ? (ar ? "اختار ردّك كعميل" : "Choose your reply") : (ar ? "انتهت التجربة" : "End of demo")}</p>
        <div className="flex flex-wrap gap-2">
          {scene.choices.map((label, i) => (
            <button key={i} type="button" onClick={() => setAnswers([...answers, i])}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">
              {mode === "shop" && !step && <span aria-hidden className={i ? "size-4 rounded-full bg-[#D7C5A7]" : "size-4 rounded-full bg-slate-900"} />}
              {label}
            </button>
          ))}
          {!scene.choices.length && <button type="button" className="min-h-11 cursor-pointer font-bold text-teal-800" onClick={() => { setMode(mode === "shop" ? "clinic" : "shop"); setAnswers([]); }}>
            {mode === "shop" ? (ar ? "جرّب حجز عيادة" : "Try clinic booking") : (ar ? "جرّب المتجر" : "Try the shop")}
          </button>}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { lang, scrollToContactWithService } = useLanguage();
  const ar = lang === "ar";
  return (
    <section id="home" className="bg-white pt-24 pb-14 sm:pt-32 lg:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-bold text-teal-800"><span className="size-2 rounded-full bg-teal-600" /><bdi dir="ltr">Wasl AI</bdi> · {ar ? "مساعد المبيعات والتسويق" : "Sales & marketing assistant"}</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.4] text-[#0F172A] sm:text-5xl xl:text-6xl">
            {ar ? "بوت يردّ على عملاءك" : "An AI assistant"}<br />
            <span className="text-[#0B7A7A]">{ar ? "بطريقتك ولهجتك" : "that speaks like you"}</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            {ar ? "بنربط وصل ببيانات متجرك أو مواعيد عيادتك عشان يجاوب على أسئلة الأسعار والشحن والحجز. ولو السؤال محتاج تدخّلك، بيحوّله لفريقك بالتفاصيل." : "Connect Wasl to your catalog, delivery rates or clinic calendar. It answers customer questions and passes anything that needs a person to your team with the details."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => scrollToContactWithService("Wasl AI")} className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#0F172A] px-6 py-4 font-bold text-white hover:bg-[#0B7A7A]">
              {ar ? "اطلب ديمو لنشاطك" : "Request a demo"}<ArrowRight size={19} aria-hidden className="text-teal-300 rtl:rotate-180" />
            </button>
            <a href={instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="font-semibold text-teal-800 underline underline-offset-4">{instagram.handle}</a>
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            {ar ? "اشتراك مقترح " : "Proposed plan "}
            <strong className="text-[#0B7A7A]">{ar ? "١٬٥٠٠ جنيه شهريًا" : "EGP 1,500/month"}</strong>
            <br />{ar ? "بنحدد القنوات والتكلفة النهائية بعد مراجعة احتياجاتك." : "Channels and final pricing depend on your setup."}
          </p>
        </div>
        <ChatDemo ar={ar} />
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-600">
          <p>{ar ? "وصل كمان بيساعدك تجهّز المحتوى والفيديوهات، تجدول النشر، وتتابع العملاء وتقارير المبيعات اليومية." : "Wasl also helps with video and content creation, scheduling posts, following up with leads and daily sales reports."}</p>
          <a href="#services" className="font-bold text-teal-800 underline underline-offset-4">{ar ? "كل خدمات وصل" : "All services"}</a>
        </div>
      </div>
    </section>
  );
}
