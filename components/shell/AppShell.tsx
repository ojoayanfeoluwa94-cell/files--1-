"use client";

import React from "react";
import { Bell, Search } from "lucide-react";
import { APP_CONFIG } from "@/lib/config";
import { usePaypulse } from "@/lib/level-context";
import { MOCK_USER } from "@/lib/mock";
import { Badge } from "@/components/ui/Badge";
import { BottomNav } from "./BottomNav";
import { CommandBar } from "./CommandBar";
import { Sidebar } from "./Sidebar";
import { DevLevelSwitcher } from "@/components/dev/DevLevelSwitcher";
import { QuickActionModal } from "@/components/banking/QuickActionModal";

export interface AppShellProps {
  children: React.ReactNode;
  hideDesktopTopBar?: boolean;
}

export function AppShell({ children, hideDesktopTopBar = false }: AppShellProps) {
  const { level, setCommandBarOpen, showToast, toast, dismissToast } = usePaypulse();

  return (
    <div className="min-h-screen flex bg-[var(--pp-cloud-ui)] text-[var(--pp-text)]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop top bar */}
        {!hideDesktopTopBar && (
          <header className="hidden lg:flex items-center justify-between gap-4 h-16 px-8 bg-white/80 backdrop-blur-md border-b border-slate-200/70 sticky top-0 z-30">
            <button
              type="button"
              onClick={() => setCommandBarOpen(true)}
              className="flex items-center gap-2.5 w-full max-w-md min-h-[40px] rounded-full bg-[var(--pp-cloud-ui)] border border-slate-200/80 px-4 text-sm text-[var(--pp-text-muted)] hover:border-[var(--pp-blue)]/40 transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-left truncate">
                Search transactions, pages, or actions...
              </span>
              <kbd className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-500 border border-slate-200">
                Ctrl K
              </kbd>
            </button>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-amber-50 border border-amber-200/80 px-3 py-1 text-xs font-medium text-amber-950">
                Prototype · Mocked data
              </span>

              <button
                type="button"
                onClick={() => showToast("All caught up — no new alerts")}
                aria-label="Notifications"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--pp-cloud-ui)] text-[var(--pp-text)] hover:bg-slate-200/70 cursor-pointer"
              >
                <Bell className="h-4 w-4" />
              </button>

              <Badge levelId={level.id} showVerified={level.verifiedEligible} size="md" />

              <div
                aria-label={MOCK_USER.name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--pp-navy)] text-white text-sm font-semibold"
              >
                MA
              </div>
            </div>
          </header>
        )}

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-6 pb-28 lg:pb-12">
          {children}

          {/* Prototype disclaimer footer */}
          <footer className="mt-10 pt-4 border-t border-slate-200/70 text-[11px] text-[var(--pp-text-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>{APP_CONFIG.prototypeBanner}</span>
            <span>{APP_CONFIG.legalDisclaimer}</span>
          </footer>
        </main>
      </div>

      <BottomNav />
      <CommandBar />
      <QuickActionModal />
      <DevLevelSwitcher />

      {/* Live toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full bg-[var(--pp-navy)] text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-xl"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="text-[var(--pp-mint)] hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
