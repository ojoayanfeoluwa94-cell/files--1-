"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronDown, ChevronLeft } from "lucide-react";
import {
  ANALYTICS_MONTH_OPTIONS,
  AnalyticsMonthOption,
  MOCK_ANALYTICS_BY_MONTH,
} from "@/lib/mock";
import { AnalyticsTabId } from "@/lib/types";
import { DonutChart } from "@/components/analytics/DonutChart";
import { InsightBanner } from "@/components/analytics/InsightBanner";
import { TrendBars } from "@/components/analytics/TrendBars";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { usePaypulse } from "@/lib/level-context";

const ANALYTICS_TABS: Array<{ id: AnalyticsTabId; label: string }> = [
  { id: "spending", label: "Spending" },
  { id: "income", label: "Income" },
  { id: "savings", label: "Savings" },
  { id: "goals", label: "Goals" },
];

export default function AnalyticsPage() {
  const { showToast } = usePaypulse();
  const [activeTab, setActiveTab] = useState<AnalyticsTabId>("spending");
  const [month, setMonth] = useState<AnalyticsMonthOption>("Aug 2026");

  const dataset = MOCK_ANALYTICS_BY_MONTH[month][activeTab];

  const cycleMonth = () => {
    const idx = ANALYTICS_MONTH_OPTIONS.indexOf(month);
    const next = ANALYTICS_MONTH_OPTIONS[(idx + 1) % ANALYTICS_MONTH_OPTIONS.length];
    setMonth(next);
  };

  return (
    <AppShell>
      {/* Top navigation bar matching ui-reference.jpg */}
      <header className="flex items-center justify-between gap-3 pb-4">
        <Link
          href="/"
          aria-label="Back to home"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--pp-tint-blue)] text-[var(--pp-navy)] hover:brightness-95 transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>

        <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--pp-text)]">
          Analytics
        </h1>

        <button
          type="button"
          onClick={cycleMonth}
          aria-label={`Switch month (current: ${month})`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--pp-navy)] shadow-xs border border-slate-100 hover:bg-slate-50 cursor-pointer"
        >
          <Calendar className="h-[18px] w-[18px]" />
        </button>
      </header>

      <div className="mx-auto max-w-[920px] flex flex-col gap-4">
        {/* Segmented pill tabs matching ui-reference.jpg (coral track + royal blue active pill) */}
        <Tabs<AnalyticsTabId>
          variant="coral"
          ariaLabel="Analytics categories"
          options={ANALYTICS_TABS}
          value={activeTab}
          onChange={setActiveTab}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Donut + 2-column legend card */}
          <Card padding="md" className="lg:col-span-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-[15px] font-semibold text-[var(--pp-text)]">
                {dataset.title}
              </h2>

              <div className="relative">
                <label htmlFor="analytics-month-select" className="sr-only">
                  Select month
                </label>
                <select
                  id="analytics-month-select"
                  value={month}
                  onChange={(e) => setMonth(e.target.value as AnalyticsMonthOption)}
                  className="appearance-none rounded-full bg-transparent pr-5 pl-2 py-1 text-xs font-medium text-[var(--pp-text-muted)] hover:text-[var(--pp-text)] cursor-pointer"
                >
                  {ANALYTICS_MONTH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--pp-text-muted)]"
                />
              </div>
            </div>

            <DonutChart
              slices={dataset.slices}
              totalAmount={dataset.totalAmount}
              centerLabel={dataset.centerLabel}
            />
          </Card>

          {/* Right column on desktop / stacked on mobile: Insight banner + Trend bars */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <InsightBanner
              title={dataset.insightTitle}
              body={dataset.insightBody}
              onClick={() =>
                showToast(`${dataset.insightTitle} — click any bar below to inspect monthly totals`)
              }
            />

            <Card padding="md">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2 className="text-[15px] font-semibold text-[var(--pp-text)]">
                  {dataset.trendTitle}
                </h2>
                <span className="text-xs text-[var(--pp-text-muted)]">
                  Tap a bar to inspect
                </span>
              </div>

              <TrendBars
                points={dataset.trendPoints}
                defaultActiveMonth={dataset.activeMonth}
              />
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
