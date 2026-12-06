"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  BarChart2,
  Coins,
  CreditCard,
  Home,
  Landmark,
  Lock,
  MessageSquareText,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  User,
} from "lucide-react";
import { usePaypulse } from "@/lib/level-context";
import { Badge } from "@/components/ui/Badge";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: Home, built: true },
  { id: "analytics", label: "Analytics", href: "/analytics", icon: BarChart2, built: true },
  { id: "payments", label: "Payments", href: null, icon: ArrowLeftRight, built: false },
  { id: "cards", label: "Cards", href: null, icon: CreditCard, built: false },
  { id: "loans", label: "Loans", href: null, icon: Landmark, built: false },
  { id: "crypto", label: "Crypto", href: null, icon: Coins, built: false },
  { id: "rooms", label: "Rooms", href: "/#rooms-preview", icon: MessageSquareText, built: true },
  { id: "profile", label: "Profile", href: null, icon: User, built: false },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { level, showToast } = usePaypulse();

  return (
    <aside
      aria-label="Primary sidebar"
      className={[
        "hidden lg:flex flex-col shrink-0 bg-white border-r border-slate-200/70 transition-all duration-200 sticky top-0 h-screen",
        collapsed ? "w-[82px]" : "w-[248px]",
      ].join(" ")}
    >
      {/* Brand header */}
      <div className="flex items-center justify-between gap-2 px-4 h-16 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="h-9 w-9 shrink-0 rounded-xl overflow-hidden bg-[var(--pp-blue)] shadow-xs">
            <img
              src="/brand/logo-mark.png"
              alt="PayPulse logo"
              className="h-full w-full object-cover scale-110"
            />
          </div>
          {!collapsed && (
            <span className="text-lg font-semibold tracking-tight text-[var(--pp-navy)] truncate">
              PayPulse
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--pp-text-muted)] hover:bg-slate-100 hover:text-[var(--pp-text)] cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : item.href && item.href !== "/#rooms-preview"
                ? pathname.startsWith(item.href)
                : false;

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex items-center gap-3 rounded-2xl px-3 min-h-[44px] text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--pp-tint-blue)] text-[var(--pp-blue-deep)]"
                    : "text-[var(--pp-text-muted)] hover:bg-slate-50 hover:text-[var(--pp-text)]",
                  collapsed ? "justify-center px-0" : "",
                ].join(" ")}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && (
                  <span className="flex-1 flex items-center justify-between gap-2">
                    <span>{item.label}</span>
                    {item.id === "rooms" && !level.canAccessInvestorRoom && (
                      <Lock className="h-3.5 w-3.5 text-slate-400" aria-label="Investor room locked" />
                    )}
                  </span>
                )}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                showToast(`${item.label} page is queued for the next build pass`)
              }
              className={[
                "flex items-center gap-3 rounded-2xl px-3 min-h-[44px] text-sm font-medium text-[var(--pp-text-muted)] hover:bg-slate-50 hover:text-[var(--pp-text)] transition-colors cursor-pointer text-left",
                collapsed ? "justify-center px-0" : "",
              ].join(" ")}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && (
                <span className="flex-1 flex items-center justify-between gap-2">
                  <span>{item.label}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
                    Next
                  </span>
                </span>
              )}
            </button>
          );
        })}

        <div className="mt-4 pt-4 border-t border-slate-100">
          <Link
            href="/onboarding"
            className={[
              "flex items-center gap-3 rounded-2xl px-3 min-h-[44px] text-sm font-medium text-[var(--pp-navy)] bg-[var(--pp-cloud-ui)] hover:bg-[var(--pp-tint-blue)] transition-colors",
              collapsed ? "justify-center px-0" : "",
            ].join(" ")}
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[var(--pp-blue)]" />
            {!collapsed && <span>Onboarding preview</span>}
          </Link>
        </div>
      </nav>

      {/* Bottom level indicator */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[var(--pp-text-muted)]">Active tier</span>
            <Badge levelId={level.id} showVerified={level.verifiedEligible} />
          </div>
          <p className="pp-statement text-sm text-[var(--pp-blue-deep)]">
            Save big. Rise higher. Pitch freely.
          </p>
        </div>
      )}
    </aside>
  );
}
