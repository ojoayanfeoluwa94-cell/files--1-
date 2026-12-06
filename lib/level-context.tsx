"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LevelConfig, LevelId } from "./types";
import { getLevelById, getProgressToNextLevel, LEVEL_ORDER } from "./levels";
import { MOCK_DEPOSIT_BY_LEVEL, MOCK_USER } from "./mock";

export type QuickActionKind = "add-money" | "send" | "convert" | "more" | null;

interface PaypulseContextValue {
  levelId: LevelId;
  level: LevelConfig;
  setLevelId: (id: LevelId) => void;
  depositAmount: number;
  addMockDeposit: (amount: number) => void;
  progress: ReturnType<typeof getProgressToNextLevel>;
  balanceHidden: boolean;
  toggleBalanceHidden: () => void;
  commandBarOpen: boolean;
  setCommandBarOpen: (open: boolean) => void;
  quickAction: QuickActionKind;
  setQuickAction: (action: QuickActionKind) => void;
  pulseMenuOpen: boolean;
  setPulseMenuOpen: (open: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  dismissToast: () => void;
}

const PaypulseContext = createContext<PaypulseContextValue | null>(null);

export function PaypulseProvider({ children }: { children: React.ReactNode }) {
  const [levelId, setLevelIdState] = useState<LevelId>(MOCK_USER.defaultLevel);
  const [depositDelta, setDepositDelta] = useState<number>(0);
  const [balanceHidden, setBalanceHidden] = useState<boolean>(false);
  const [commandBarOpen, setCommandBarOpen] = useState<boolean>(false);
  const [quickAction, setQuickAction] = useState<QuickActionKind>(null);
  const [pulseMenuOpen, setPulseMenuOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  // Allow URL ?level=investor for deep-linking & verification across levels
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paramLevel = params.get("level") as LevelId | null;
    if (paramLevel && LEVEL_ORDER.includes(paramLevel)) {
      setLevelIdState(paramLevel);
    }
  }, []);

  // Global Cmd/Ctrl + K shortcut for CommandBar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandBarOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandBarOpen(false);
        setPulseMenuOpen(false);
        setQuickAction(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLevelId = useCallback((id: LevelId) => {
    setLevelIdState(id);
    setDepositDelta(0);
  }, []);

  const addMockDeposit = useCallback((amount: number) => {
    setDepositDelta((prev) => prev + amount);
  }, []);

  const toggleBalanceHidden = useCallback(() => {
    setBalanceHidden((prev) => !prev);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const depositAmount = MOCK_DEPOSIT_BY_LEVEL[levelId] + depositDelta;
  const level = getLevelById(levelId);
  const progress = getProgressToNextLevel(depositAmount, levelId);

  return (
    <PaypulseContext.Provider
      value={{
        levelId,
        level,
        setLevelId,
        depositAmount,
        addMockDeposit,
        progress,
        balanceHidden,
        toggleBalanceHidden,
        commandBarOpen,
        setCommandBarOpen,
        quickAction,
        setQuickAction,
        pulseMenuOpen,
        setPulseMenuOpen,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </PaypulseContext.Provider>
  );
}

export function usePaypulse() {
  const ctx = useContext(PaypulseContext);
  if (!ctx) {
    throw new Error("usePaypulse must be used inside PaypulseProvider");
  }
  return ctx;
}
