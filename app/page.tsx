"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Lock, Search, Unlock } from "lucide-react";
import { APP_CONFIG } from "@/lib/config";
import { canAccessInvestorRoom, canPostInCommunityRoom } from "@/lib/levels";
import { usePaypulse } from "@/lib/level-context";
import {
  getVisibleChatForLevel,
  getVisiblePitchesForLevel,
  MOCK_TRANSACTIONS,
  MOCK_USER,
} from "@/lib/mock";
import { RoomId } from "@/lib/types";
import { BalanceCard } from "@/components/banking/BalanceCard";
import { QuickActionGrid } from "@/components/banking/QuickAction";
import { TransactionRow } from "@/components/banking/TransactionRow";
import { LevelProgress } from "@/components/levels/LevelProgress";
import { ChatPanel } from "@/components/rooms/ChatPanel";
import { PitchCard } from "@/components/rooms/PitchCard";
import { RoomLockedState } from "@/components/rooms/RoomLockedState";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";

export default function HomeDashboardPage() {
  const {
    levelId,
    level,
    depositAmount,
    balanceHidden,
    toggleBalanceHidden,
    setCommandBarOpen,
    setQuickAction,
    showToast,
  } = usePaypulse();

  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomId>("community");

  const displayedTransactions = useMemo(
    () => (showAllTransactions ? MOCK_TRANSACTIONS : MOCK_TRANSACTIONS.slice(0, 4)),
    [showAllTransactions]
  );

  // Guarded selectors: Creditor..Achiever receive null for Investor Room feeds
  const { communityPitches, investorPitches } = useMemo(
    () => getVisiblePitchesForLevel(levelId),
    [levelId]
  );
  const { communityMessages, investorMessages } = useMemo(
    () => getVisibleChatForLevel(levelId),
    [levelId]
  );

  const hasInvestorRoomAccess = canAccessInvestorRoom(levelId);
  const canPostCommunity = canPostInCommunityRoom(levelId);

  return (
    <AppShell>
      {/* Mobile greeting top row matching ui-reference.jpg */}
      <header className="lg:hidden flex items-center justify-between gap-3 pt-1 pb-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/onboarding"
            aria-label="PayPulse onboarding"
            className="h-10 w-10 shrink-0 flex items-center justify-center overflow-hidden"
          >
            <img
              src="/brand/logo-mark-mint.png"
              alt="PayPulse mark"
              className="h-10 w-10 object-contain scale-125 mix-blend-multiply"
            />
          </Link>
          <div className="min-w-0">
            <h1 className="text-[19px] font-semibold tracking-tight text-[var(--pp-text)] leading-tight truncate">
              Good morning
            </h1>
            <p className="text-xs text-[var(--pp-text-muted)] truncate">
              {MOCK_USER.greetingLine}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCommandBarOpen(true)}
            aria-label="Search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--pp-text)] shadow-xs border border-slate-100 hover:bg-slate-50 cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => showToast("All caught up — no new alerts")}
            aria-label="Notifications"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--pp-text)] shadow-xs border border-slate-100 hover:bg-slate-50 cursor-pointer"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-3 h-2 w-2 rounded-full bg-[var(--pp-coral)]"
            />
          </button>
        </div>
      </header>

      {/* Desktop greeting banner */}
      <div className="hidden lg:flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--pp-text)]">
            Good morning, {MOCK_USER.firstName}
          </h1>
          <p className="text-sm text-[var(--pp-text-muted)] mt-0.5">
            {MOCK_USER.greetingLine} · {APP_CONFIG.brandPromise}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/analytics"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-4 min-h-[40px] text-sm font-medium text-[var(--pp-text)] hover:bg-slate-50"
          >
            Analytics
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Main responsive grid: single mobile column, 2-column on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Primary banking column */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <BalanceCard
            balance={depositAmount}
            monthChangePercent={MOCK_USER.monthChangePercent}
            hidden={balanceHidden}
            onToggleHidden={toggleBalanceHidden}
          />

          <QuickActionGrid onSelect={(kind) => setQuickAction(kind)} />

          {/* Recent Transactions matching ui-reference.jpg */}
          <section aria-labelledby="recent-transactions-heading">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2
                id="recent-transactions-heading"
                className="text-base font-semibold text-[var(--pp-text)]"
              >
                Recent Transactions
              </h2>
              <button
                type="button"
                onClick={() => setShowAllTransactions((s) => !s)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--pp-text-muted)] hover:text-[var(--pp-blue)] min-h-[36px] px-1 cursor-pointer"
              >
                <span>{showAllTransactions ? "Show less" : "See all"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <Card padding="sm" className="divide-y divide-slate-100">
              {displayedTransactions.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  transaction={tx}
                  hidden={balanceHidden}
                />
              ))}
            </Card>
          </section>
        </div>

        {/* Secondary column: Level progress, brand card, and pitch-room access preview */}
        <div className="lg:col-span-5 flex flex-col gap-5" id="rooms-preview">
          <LevelProgress
            onOpenRooms={() => {
              setActiveRoom("investor");
              document
                .getElementById("pitch-rooms-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />

          {/* Pitch rooms preview enforcing level-based access & no cold DMs */}
          <section
            id="pitch-rooms-section"
            aria-labelledby="pitch-rooms-heading"
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2
                  id="pitch-rooms-heading"
                  className="text-base font-semibold text-[var(--pp-text)]"
                >
                  Pitch rooms
                </h2>
                <Badge levelId={level.id} showVerified={level.verifiedEligible} />
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--pp-text-muted)]">
                {hasInvestorRoomAccess ? (
                  <>
                    <Unlock className="h-3.5 w-3.5 text-[var(--pp-mint)]" />
                    Investor unlocked
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    Investor locked
                  </>
                )}
              </span>
            </div>

            <Tabs<RoomId>
              variant="neutral"
              ariaLabel="Pitch room tabs"
              value={activeRoom}
              onChange={setActiveRoom}
              options={[
                { id: "community", label: "Community Room" },
                {
                  id: "investor",
                  label: hasInvestorRoomAccess ? "Investor Room" : "Investor Room (Locked)",
                },
              ]}
            />

            {activeRoom === "community" ? (
              <div className="flex flex-col gap-3">
                {!canPostCommunity && (
                  <div className="rounded-2xl bg-[var(--pp-navy)] text-white px-4 py-3 text-xs flex items-center justify-between gap-2">
                    <span>
                      Oversight mode: at <strong className="text-[var(--pp-mint)]">{level.name}</strong>, you read the Community Room and act on pitches.
                    </span>
                  </div>
                )}

                <PitchCard
                  pitch={communityPitches[0]}
                  viewerLevelId={levelId}
                  onAction={showToast}
                />

                <ChatPanel
                  title="Community Room chat"
                  messages={communityMessages}
                  canPost={canPostCommunity}
                  readOnlyNotice={`${level.name} members browse Community chat in read-only mode. Use Message pitcher above to connect.`}
                />
              </div>
            ) : hasInvestorRoomAccess && investorPitches && investorMessages ? (
              <div className="flex flex-col gap-3">
                <div className="rounded-2xl bg-[var(--pp-navy)] text-white px-4 py-3 text-xs">
                  Welcome to the private <strong className="text-[var(--pp-mint)]">Investor Room</strong>. Verified Elite and Investor members only.
                </div>

                <PitchCard
                  pitch={investorPitches[0]}
                  viewerLevelId={levelId}
                  onAction={showToast}
                />

                <ChatPanel
                  title="Investor Room chat"
                  messages={investorMessages}
                  canPost={true}
                />
              </div>
            ) : (
              <RoomLockedState
                currentLevelId={levelId}
                depositAmount={depositAmount}
                onAddMoneyClick={() => setQuickAction("add-money")}
              />
            )}
          </section>

          {/* Brand statement card using Editor's Note / Instrument Serif italic */}
          <div className="rounded-[24px] bg-[var(--pp-blue)] p-5 text-white shadow-[var(--pp-shadow-card)] relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-6 opacity-15"
            >
              <img
                src="/brand/logo-mark.png"
                alt=""
                className="h-28 w-28 object-contain"
              />
            </div>
            <p className="pp-statement text-[28px] leading-tight relative">
              {APP_CONFIG.brandLine}
            </p>
            <p className="text-xs text-white/85 mt-2 relative">
              {APP_CONFIG.brandPromise}
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
