"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, CreditCard, Home, User } from "lucide-react";
import { usePaypulse } from "@/lib/level-context";

export function BottomNav() {
  const pathname = usePathname();
  const { setPulseMenuOpen, pulseMenuOpen, showToast } = usePaypulse();

  const isHome = pathname === "/";
  const isAnalytics = pathname.startsWith("/analytics");

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100 rounded-t-[24px] shadow-[0_-6px_24px_rgba(15,23,42,0.06)]"
    >
      <div className="mx-auto max-w-[480px] grid grid-cols-5 items-end px-2 pt-2 pb-2.5">
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          className={[
            "flex flex-col items-center justify-center gap-1 min-h-[44px] text-[11px] font-medium transition-colors",
            isHome ? "text-[var(--pp-blue)]" : "text-[var(--pp-text-muted)] hover:text-[var(--pp-text)]",
          ].join(" ")}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/analytics"
          aria-current={isAnalytics ? "page" : undefined}
          className={[
            "flex flex-col items-center justify-center gap-1 min-h-[44px] text-[11px] font-medium transition-colors",
            isAnalytics ? "text-[var(--pp-blue)]" : "text-[var(--pp-text-muted)] hover:text-[var(--pp-text)]",
          ].join(" ")}
        >
          <BarChart2 className="h-5 w-5" />
          <span>Analytics</span>
        </Link>

        {/* Centre pulse button */}
        <div className="flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={() => setPulseMenuOpen(!pulseMenuOpen)}
            aria-label="Open quick pulse actions"
            aria-expanded={pulseMenuOpen}
            className="relative -mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--pp-blue)] ring-4 ring-[var(--pp-cloud-ui)] shadow-[var(--pp-shadow-float)] overflow-hidden transition-transform active:scale-95 cursor-pointer"
          >
            <img
              src="/brand/logo-mark.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover scale-110"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => showToast("Cards page is queued for the next build pass")}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] text-[11px] font-medium text-[var(--pp-text-muted)] hover:text-[var(--pp-text)] cursor-pointer"
        >
          <CreditCard className="h-5 w-5" />
          <span>Cards</span>
        </button>

        <button
          type="button"
          onClick={() => showToast("Profile & security is queued for the next build pass")}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] text-[11px] font-medium text-[var(--pp-text-muted)] hover:text-[var(--pp-text)] cursor-pointer"
        >
          <User className="h-5 w-5" />
          <span>Profile</span>
        </button>
      </div>
    </nav>
  );
}
