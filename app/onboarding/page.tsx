"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { APP_CONFIG } from "@/lib/config";
import { DevLevelSwitcher } from "@/components/dev/DevLevelSwitcher";

const STEPS = [
  {
    id: 1,
    counter: "01 / 03",
    titleLines: ["Save Big", "Rise Higher,", "Pitch Freely."],
    subtitle: "Save, spend, and grow your wealth — all in one simple place.",
    cta: "Get Started",
  },
  {
    id: 2,
    counter: "02 / 03",
    titleLines: ["Every deposit", "unlocks your", "next tier."],
    subtitle:
      "Progress from Creditor to Saver, Builder, Grower, Achiever, Elite, and Investor at 10M+.",
    cta: "Continue",
  },
  {
    id: 3,
    counter: "03 / 03",
    titleLines: ["Pitch ideas.", "Meet vetted", "backers."],
    subtitle:
      "Community Room lets builders pitch freely. Investors connect via Message pitcher — no cold DMs.",
    cta: "Enter PayPulse",
  },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const current = STEPS[stepIndex];

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#E4EBFB] flex items-center justify-center sm:p-6">
      {/* Mobile-first onboarding screen frame matching ui-reference.jpg */}
      <main
        style={{ background: "var(--pp-onboarding-gradient)" }}
        className="relative w-full min-h-screen sm:min-h-[760px] sm:max-w-[400px] sm:rounded-[36px] overflow-hidden text-white flex flex-col justify-between px-6 pt-6 pb-8 shadow-2xl"
      >
        {/* Background P-mark / coral ribbon accents matching ui-reference.jpg */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 bottom-28 h-52 w-52 rounded-full bg-[var(--pp-coral-ui)]/80 blur-[1px] -rotate-12"
          style={{
            clipPath: "polygon(0 25%, 100% 0, 88% 100%, 10% 80%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 bottom-36 h-28 w-44 rounded-full bg-[var(--pp-coral)]/75 -rotate-12"
        />

        {/* Top progress header: 01 / 03 + progress bar + Skip */}
        <header className="relative z-10 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-white/85 tabular-nums shrink-0">
            {current.counter}
          </span>

          <div className="flex-1 grid grid-cols-3 gap-1.5" aria-hidden="true">
            {STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={[
                  "h-[3px] rounded-full transition-colors",
                  idx <= stepIndex ? "bg-white" : "bg-white/25",
                ].join(" ")}
              />
            ))}
          </div>

          <Link
            href="/"
            className="text-xs font-medium text-white/90 hover:text-white min-h-[36px] inline-flex items-center px-1"
          >
            Skip
          </Link>
        </header>

        {/* Copy block */}
        <section className="relative z-10 mt-8">
          <h1 className="text-[38px] sm:text-[40px] font-bold leading-[1.06] tracking-tight text-white">
            {current.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-4 text-sm text-white/80 leading-relaxed max-w-[300px]">
            {current.subtitle}
          </p>

          {/* Animated pulse stroke accent (respects prefers-reduced-motion) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 36"
            className="mt-4 h-7 w-40 text-[var(--pp-mint)]"
            fill="none"
          >
            <path
              d="M2 18 H48 L58 30 L74 6 L84 29 L100 8 L108 18 H218"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pp-pulse-draw"
            />
          </svg>
        </section>

        {/* Visual centerpiece matching step */}
        <section className="relative z-10 my-6 flex items-center justify-center">
          {stepIndex === 0 && (
            <div className="relative flex flex-col items-center">
              {/* Pedestal base */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 h-12 w-52 rounded-full bg-[#091C7A] shadow-inner border-t border-white/15"
              />
              {/* Wallet + PayPulse VISA card */}
              <div className="relative w-[224px]">
                <div className="mx-auto w-[190px] -mb-14 translate-x-2 rotate-[8deg] rounded-[16px] overflow-hidden shadow-2xl border border-white/20">
                  <img
                    src="/brand/card-blue.jpg"
                    alt="PayPulse VISA card"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="relative z-10 h-[128px] w-full rounded-[24px] bg-gradient-to-br from-[#131F3D] to-[#0B1224] border border-white/15 shadow-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl overflow-hidden bg-[var(--pp-blue)]">
                      <img
                        src="/brand/logo-mark.png"
                        alt="PayPulse mark"
                        className="h-full w-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">PayPulse</p>
                      <p className="text-[11px] text-white/65">Multi-level wallet</p>
                    </div>
                  </div>
                  <div className="h-7 w-9 rounded-l-full bg-[#1C2A4D] border border-white/15 flex items-center pl-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {stepIndex === 1 && (
            <div className="w-full rounded-[24px] bg-white/10 backdrop-blur-md border border-white/15 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>7 deposit-driven levels</span>
                <TrendingUp className="h-4 w-4 text-[var(--pp-mint)]" />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  "1. Creditor",
                  "2. Saver",
                  "3. Builder",
                  "4. Grower",
                  "5. Achiever",
                  "6. Elite",
                ].map((lvl) => (
                  <div
                    key={lvl}
                    className="rounded-xl bg-white/10 px-3 py-2 font-medium text-white"
                  >
                    {lvl}
                  </div>
                ))}
                <div className="col-span-2 rounded-xl bg-[var(--pp-mint)] px-3 py-2 font-semibold text-[var(--pp-navy)] flex items-center justify-between">
                  <span>7. Investor</span>
                  <span>10,000,000+</span>
                </div>
              </div>
            </div>
          )}

          {stepIndex === 2 && (
            <div className="w-full rounded-[24px] overflow-hidden border border-white/15 bg-[#0F172A]/85 shadow-xl">
              <div className="relative h-28 overflow-hidden">
                <img
                  src="/brand/brand-wordmark.jpg"
                  alt="PayPulse wordmark"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="pp-statement text-2xl text-[var(--pp-mint)]">
                  {APP_CONFIG.brandLine}
                </p>
                <div className="flex items-start gap-2 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--pp-mint)] mt-0.5" />
                  <span>
                    Prototype only · {APP_CONFIG.roomSafetyNotice}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Bottom CTA pill button matching ui-reference.jpg */}
        <footer className="relative z-10 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[54px] rounded-full bg-white text-[var(--pp-navy)] font-semibold text-base shadow-lg hover:bg-slate-50 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{current.cta}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="text-center text-[11px] text-white/70 flex items-center justify-center gap-1">
            <Sparkles className="h-3 w-3 text-[var(--pp-mint)]" />
            <span>Prototype preview — no real money or KYC</span>
          </p>
        </footer>
      </main>

      <DevLevelSwitcher className="!bottom-3 hidden sm:block" />
    </div>
  );
}
