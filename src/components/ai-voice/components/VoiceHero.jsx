import React from "react";
import { ArrowRight, Check, Sparkles, Globe2, Clock3 } from "lucide-react";
import VoiceWidget from "./VoiceWidget";

const CHECKS = ["No coding required", "100+ languages", "24/7 available"];

const VoiceHero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-[#050505] pb-16 pt-32 sm:pt-40 lg:pb-28 lg:pt-44">
      {/* ---------- background glow + grid ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(209,242,56,0.10),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[600px] bg-grid-faint opacity-70 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_30%,transparent_80%)]" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#D1F238]/[0.06] blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#D1F238]/[0.07] blur-[130px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* =================================================
            LEFT — COPY
        ================================================= */}
        <div className="flex flex-col items-start">
          {/* New badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#27272A] bg-[#111111]/90 py-1 pl-1 pr-4 text-xs font-medium text-[#D1F238] backdrop-blur">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D1F238] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black">
              <Sparkles size={11} strokeWidth={2.6} />
              New
            </span>
            AI Voice Agents for modern websites
          </div>

          {/* Massive headline */}
          <h1 className="mt-7 text-balance font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-[72px]">
            <span className="block">Your Website, Now</span>
            <span className="block">
              Powered by <span className="text-[#D1F238]">AI Voice</span>
            </span>
          </h1>

          <h2 className="mt-6 max-w-xl text-lg font-semibold leading-snug text-[#D4D4D8] sm:text-[22px]">
            Turn Every Website Visit Into a Real Conversation.
          </h2>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
            Give your customers an intelligent voice experience that feels natural and effortless.
            Answer questions instantly, discover products, navigate website pages, book appointments,
            and capture valuable leads — all through human-like AI conversations, 24/7 in 100+ languages.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("lead-packages")}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#D1F238] px-7 py-3.5 text-sm font-bold text-black shadow-[0_0_0_1px_rgba(209,242,56,0.25),0_14px_40px_rgba(209,242,56,0.18)] transition-all duration-300 hover:bg-[#E3FF5C] hover:shadow-[0_0_45px_rgba(209,242,56,0.35)] active:scale-95"
            >
              Get Started
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("voice-demo")}
              className="inline-flex items-center gap-2 rounded-full border border-white bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 active:scale-95"
            >
              Try Demo
            </button>
          </div>

          {/* Checklist */}
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#A1A1AA]">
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
        <div className="relative mx-auto w-full max-w-[440px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-[56px] bg-[radial-gradient(circle_at_50%_40%,rgba(209,242,56,0.14),transparent_65%)] blur-2xl"
          />

          <div className="relative rounded-[44px] border-[6px] border-[#27272A] bg-[#111111] p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_50px_120px_rgba(0,0,0,0.85),0_0_90px_rgba(209,242,56,0.10)]">
            <div className="overflow-hidden rounded-[32px] border border-[#27272A] bg-[#111111]">
              {/* browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-[#27272A] bg-[#0A0A0A] px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-3 flex-1 truncate rounded-full border border-[#27272A] bg-black/40 px-3 py-1 text-center font-mono text-[10.5px] text-[#A1A1AA]">
                  fexa.ai/voice
                </span>
                <span className="h-4 w-4" />
              </div>

              <VoiceWidget />
            </div>
          </div>

          {/* floating chips */}
          <div className="absolute -left-5 bottom-20 hidden animate-float items-center gap-2 rounded-2xl border border-[#27272A] bg-[#111111]/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#D1F238]/10 text-[#D1F238]">
              <Clock3 size={14} />
            </span>
            24/7 Live
          </div>

          <div
            className="absolute -right-4 top-16 hidden animate-float items-center gap-2 rounded-2xl border border-[#27272A] bg-[#111111]/90 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur sm:flex"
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
