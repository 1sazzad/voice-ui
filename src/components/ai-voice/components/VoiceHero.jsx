import React from "react";
import { ArrowRight, Check, Sparkles, Globe2, Clock3 } from "lucide-react";
import VoiceWidget from "./VoiceWidget";

const CHECKS = ["No coding required", "100+ languages", "24/7 available"];

const VoiceHero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="voice-hero-section relative overflow-hidden bg-[#050505]">
      {/* ---------- background glow + grid ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(209,242,56,0.10),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[600px] bg-grid-faint opacity-70 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_30%,transparent_80%)]" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#D1F238]/[0.06] blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#D1F238]/[0.07] blur-[130px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 sm:px-5 md:gap-12 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* =================================================
            LEFT — COPY
        ================================================= */}
        <div className="flex flex-col items-start">
          {/* New badge */}
          <div className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-[#27272A] bg-[#111111]/90 py-1 pl-1 pr-4 text-xs font-medium leading-tight text-[#D1F238] backdrop-blur">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D1F238] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black">
              <Sparkles size={11} strokeWidth={2.6} />
              New
            </span>
            AI Voice Agents for modern websites
          </div>

          {/* Massive headline */}
          <h1 className="mt-4 max-w-[11em] text-balance font-display text-[clamp(30px,9vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-white md:mt-6 lg:text-[clamp(40px,4vw,64px)]">
            Your Website, Now Powered by <span className="text-[#D1F238]">AI Voice</span>
          </h1>

          <h2 className="mt-3 max-w-xl text-[18px] font-semibold leading-snug text-[#D4D4D8] md:mt-4 md:text-[22px]">
            Turn Every Website Visit Into a Real Conversation.
          </h2>

          <p className="mt-3 max-w-xl text-[15px] leading-[1.5] text-[#A1A1AA] md:mt-4 md:text-base md:leading-[1.6]">
            Give your customers an intelligent voice experience that feels natural and effortless.
            Answer questions instantly, discover products, navigate website pages, book appointments,
            and capture valuable leads — all through human-like AI conversations, 24/7 in 100+ languages.
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
            <button
              type="button"
              onClick={() => scrollTo("lead-packages")}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#D1F238] px-6 py-3 text-sm font-bold text-black shadow-[0_0_0_1px_rgba(209,242,56,0.25),0_14px_40px_rgba(209,242,56,0.18)] transition-all duration-300 hover:bg-[#E3FF5C] hover:shadow-[0_0_45px_rgba(209,242,56,0.35)] active:scale-95 md:px-7 md:py-3.5"
            >
              Get Started
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("voice-demo")}
              className="inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 active:scale-95 md:px-7 md:py-3.5"
            >
              Try Demo
            </button>
          </div>

          {/* Checklist */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[#A1A1AA] md:mt-8 md:gap-x-7 md:gap-y-3">
            {CHECKS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#D1F238]/10 text-[#D1F238]">
                  <Check size={12} strokeWidth={3.2} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* =================================================
            RIGHT — DEVICE MOCKUP + LIVE WIDGET
        ================================================= */}
        <div className="voice-phone self-center relative mx-auto min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-[56px] bg-[radial-gradient(circle_at_50%_40%,rgba(209,242,56,0.14),transparent_65%)] blur-2xl"
          />

          <div className="voice-phone-frame">
            <div className="voice-phone-screen">
              {/* smartphone status bar + camera cutout */}
              <div className="voice-phone-status" aria-hidden="true">
                <span className="voice-phone-time">9:41</span>
                <span className="voice-phone-island" />
                <span className="voice-phone-indicators">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <VoiceWidget />
            </div>
          </div>

          {/* floating chips */}
          <div className="absolute left-0 bottom-24 hidden animate-float items-center gap-2 rounded-2xl border border-[#27272A] bg-[#111111]/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur sm:flex lg:-left-5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#D1F238]/10 text-[#D1F238]">
              <Clock3 size={14} />
            </span>
            24/7 Live
          </div>

          <div
            className="absolute right-0 top-20 hidden animate-float items-center gap-2 rounded-2xl border border-[#27272A] bg-[#111111]/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur sm:flex lg:-right-4"
            style={{ animationDelay: "1.2s" }}
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#D1F238]/10 text-[#D1F238]">
              <Globe2 size={14} />
            </span>
            100+ Languages
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceHero;
