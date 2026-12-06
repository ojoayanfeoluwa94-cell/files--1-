"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, BarChart2, Plus, Send, Sparkles, X } from "lucide-react";
import { APP_CONFIG, formatCurrency } from "@/lib/config";
import { usePaypulse } from "@/lib/level-context";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function QuickActionModal() {
  const {
    quickAction,
    setQuickAction,
    pulseMenuOpen,
    setPulseMenuOpen,
    addMockDeposit,
    showToast,
  } = usePaypulse();
  const [amountInput, setAmountInput] = useState("250");
  const [recipient, setRecipient] = useState("Builder Reserve Room");

  // Centre Pulse Quick Menu Sheet
  if (pulseMenuOpen && !quickAction) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="PayPulse quick actions"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4"
        onClick={() => setPulseMenuOpen(false)}
      >
        <div
          className="w-full max-w-sm rounded-[28px] bg-white p-5 shadow-2xl border border-slate-100"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl overflow-hidden bg-[var(--pp-blue)]">
                <img
                  src="/brand/logo-mark.png"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover scale-110"
                />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[var(--pp-text)]">
                  Pulse actions
                </h3>
                <p className="text-xs text-[var(--pp-text-muted)]">
                  Prototype shortcuts (no real money)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPulseMenuOpen(false)}
              aria-label="Close pulse menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100 text-[var(--pp-text-muted)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setPulseMenuOpen(false);
                setQuickAction("add-money");
              }}
              className="flex items-center gap-2.5 rounded-2xl bg-[var(--pp-tint-blue)] p-3.5 text-left text-sm font-semibold text-[var(--pp-navy)] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add money
            </button>
            <button
              type="button"
              onClick={() => {
                setPulseMenuOpen(false);
                setQuickAction("send");
              }}
              className="flex items-center gap-2.5 rounded-2xl bg-[var(--pp-tint-slate)]/55 p-3.5 text-left text-sm font-semibold text-[var(--pp-navy)] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send payment
            </button>
            <button
              type="button"
              onClick={() => {
                setPulseMenuOpen(false);
                setQuickAction("convert");
              }}
              className="flex items-center gap-2.5 rounded-2xl bg-[var(--pp-tint-rose)]/65 p-3.5 text-left text-sm font-semibold text-[var(--pp-navy)] cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Convert
            </button>
            <Link
              href="/analytics"
              onClick={() => setPulseMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-2xl bg-slate-100 p-3.5 text-left text-sm font-semibold text-[var(--pp-navy)]"
            >
              <BarChart2 className="h-4 w-4" />
              Analytics
            </Link>
          </div>

          <Link
            href="/onboarding"
            onClick={() => setPulseMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-slate-200 min-h-[44px] text-sm font-medium text-[var(--pp-text)] hover:bg-slate-50"
          >
            <Sparkles className="h-4 w-4 text-[var(--pp-blue)]" />
            View onboarding flow
          </Link>
        </div>
      </div>
    );
  }

  if (!quickAction) return null;

  const numericAmount = Number(amountInput) || 0;
  const fee = 0;

  const titles: Record<Exclude<typeof quickAction, null>, string> = {
    "add-money": "Add money",
    send: "Send payment",
    convert: "Convert funds",
    more: "More actions",
  };

  const buttonLabels: Record<Exclude<typeof quickAction, null>, string> = {
    "add-money": "Add money",
    send: "Send payment",
    convert: "Convert funds",
    more: "Done",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickAction === "add-money" && numericAmount > 0) {
      addMockDeposit(numericAmount);
      showToast(`Money added (${formatCurrency(numericAmount)} simulated)`);
    } else if (quickAction === "send") {
      showToast("Payment sent");
    } else if (quickAction === "convert") {
      showToast("Funds converted");
    } else {
      showToast("Action noted");
    }
    setQuickAction(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titles[quickAction]}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4"
      onClick={() => setQuickAction(null)}
    >
      <div
        className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="text-lg font-semibold text-[var(--pp-text)]">
            {titles[quickAction]}
          </h3>
          <button
            type="button"
            onClick={() => setQuickAction(null)}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100 text-[var(--pp-text-muted)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {quickAction === "more" ? (
          <div className="flex flex-col gap-2.5">
            <Link
              href="/onboarding"
              onClick={() => setQuickAction(null)}
              className="rounded-2xl bg-[var(--pp-cloud-ui)] px-4 py-3 text-sm font-medium text-[var(--pp-text)] hover:bg-[var(--pp-tint-blue)]"
            >
              Preview 3-step onboarding →
            </Link>
            <Link
              href="/analytics"
              onClick={() => setQuickAction(null)}
              className="rounded-2xl bg-[var(--pp-cloud-ui)] px-4 py-3 text-sm font-medium text-[var(--pp-text)] hover:bg-[var(--pp-tint-blue)]"
            >
              Open spending & savings analytics →
            </Link>
            <p className="text-xs text-[var(--pp-text-muted)] pt-1">
              Deposit rooms, Loans, Cards, Crypto, and full Rooms pages will be added in the next pass.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label={`Amount (${APP_CONFIG.currency.code})`}
              type="number"
              min={1}
              step="any"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
            />

            <Input
              label={quickAction === "add-money" ? "Destination" : "Recipient"}
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />

            {/* Compliance rule: show fees, rates, and total before any money action */}
            <div className="rounded-2xl bg-[var(--pp-cloud-ui)] p-3.5 text-xs flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[var(--pp-text-muted)]">
                <span>Prototype fee</span>
                <span className="tabular-nums">{formatCurrency(fee)}</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-[var(--pp-text)]">
                <span>Total (simulated)</span>
                <span className="tabular-nums">{formatCurrency(numericAmount + fee)}</span>
              </div>
              <p className="text-[11px] text-[var(--pp-text-muted)] pt-1 border-t border-slate-200/70">
                {APP_CONFIG.prototypeBanner}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button variant="secondary" onClick={() => setQuickAction(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {buttonLabels[quickAction]}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
