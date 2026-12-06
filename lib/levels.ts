import { LevelConfig, LevelId } from "./types";

/**
 * Seven PayPulse deposit-driven levels in ascending order.
 * Only Investor (10,000,000 and above) is confirmed; intermediate thresholds
 * are marked TODO(owner) and can be updated in this single config file.
 */
export const LEVELS: LevelConfig[] = [
  {
    id: "creditor",
    order: 1,
    name: "Creditor",
    minDeposit: 0,
    thresholdConfirmed: true,
    color: "#64748B",
    badgeBg: "#E2E8F0",
    badgeText: "#0F172A",
    summary: "Starting tier with full everyday banking and Community Room access.",
    perks: [
      "Everyday save, spend, and send",
      "Post ideas in the Community Room",
      "Deposit rooms with no ceiling",
    ],
    canAccessInvestorRoom: false,
    communityMode: "participate",
    verifiedEligible: false,
  },
  {
    id: "saver",
    order: 2,
    name: "Saver",
    minDeposit: 5_000, // TODO(owner): confirm Saver deposit threshold
    thresholdConfirmed: false,
    color: "#2563EB",
    badgeBg: "#E0EBFF",
    badgeText: "#1E3A9F",
    summary: "Consistent saving unlocks goal tracking and priority pitch visibility.",
    perks: [
      "Auto-save rules and goal insights",
      "Community Room pitching and chat",
      "Standard virtual cards",
    ],
    canAccessInvestorRoom: false,
    communityMode: "participate",
    verifiedEligible: false,
  },
  {
    id: "builder",
    order: 3,
    name: "Builder",
    minDeposit: 50_000, // TODO(owner): confirm Builder deposit threshold
    thresholdConfirmed: false,
    color: "#2DD4A8",
    badgeBg: "#D1FAE5",
    badgeText: "#0F172A", // Dark navy on mint tint for WCAG >= 4.5:1 contrast
    summary: "Growing balances unlock higher card limits and loan calculator previews.",
    perks: [
      "Higher daily transfer limits",
      "Community Room spotlight eligibility",
      "Multi-room savings goals",
    ],
    canAccessInvestorRoom: false,
    communityMode: "participate",
    verifiedEligible: false,
  },
  {
    id: "grower",
    order: 4,
    name: "Grower",
    minDeposit: 250_000, // TODO(owner): confirm Grower deposit threshold
    thresholdConfirmed: false,
    color: "#7C4DFF",
    badgeBg: "#EDE9FE",
    badgeText: "#3B0764",
    summary: "Stronger deposit base with lower mock borrowing rates and priority alerts.",
    perks: [
      "Lower prototype loan rate tiers",
      "Featured Community Room tags",
      "Custom spending rules",
    ],
    canAccessInvestorRoom: false,
    communityMode: "participate",
    verifiedEligible: false,
  },
  {
    id: "achiever",
    order: 5,
    name: "Achiever",
    minDeposit: 1_000_000, // TODO(owner): confirm Achiever deposit threshold
    thresholdConfirmed: false,
    color: "#FF6B6B",
    badgeBg: "#FFE4E6",
    badgeText: "#881337",
    summary: "One step away from the Investor Room with elevated deposit privileges.",
    perks: [
      "Priority review before Elite",
      "Unlimited virtual cards (mock)",
      "Community Room mentor badge",
    ],
    canAccessInvestorRoom: false,
    communityMode: "participate",
    verifiedEligible: false,
  },
  {
    id: "elite",
    order: 6,
    name: "Elite",
    minDeposit: 5_000_000, // TODO(owner): confirm Elite deposit threshold
    thresholdConfirmed: false,
    color: "#0F172A",
    badgeBg: "#0F172A",
    badgeText: "#2DD4A8",
    summary: "Unlocks the private Investor Room plus read-only oversight of the Community Room.",
    perks: [
      "Investor Room access and pitching",
      "Read-only browse and Save/Message in Community Room",
      "Verified Elite badge",
    ],
    canAccessInvestorRoom: true,
    communityMode: "readonly",
    verifiedEligible: true,
  },
  {
    id: "investor",
    order: 7,
    name: "Investor",
    minDeposit: 10_000_000, // Confirmed: 10,000,000 and above
    thresholdConfirmed: true,
    color: "#2DD4A8",
    badgeBg: "#2DD4A8",
    badgeText: "#0F172A", // Navy on mint per contrast rules
    summary: "Automatic at 10,000,000+ in deposits. Full Investor Room & deal pipeline access.",
    perks: [
      "Automatic Investor status at 10M+",
      "Full Investor Room and deal directory",
      "Message pitchers directly from pitches",
    ],
    canAccessInvestorRoom: true,
    communityMode: "readonly",
    verifiedEligible: true,
  },
];

export const LEVEL_ORDER: LevelId[] = LEVELS.map((l) => l.id);

export function getLevelById(id: LevelId): LevelConfig {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0];
}

export function getLevelForDeposit(totalDeposits: number): LevelConfig {
  let matched = LEVELS[0];
  for (const level of LEVELS) {
    if (totalDeposits >= level.minDeposit) {
      matched = level;
    }
  }
  return matched;
}

export function getNextLevel(currentId: LevelId): LevelConfig | null {
  const idx = LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx >= LEVELS.length - 1) return null;
  return LEVELS[idx + 1];
}

export function getProgressToNextLevel(
  depositAmount: number,
  currentId: LevelId
): {
  current: LevelConfig;
  next: LevelConfig | null;
  percent: number;
  remaining: number;
} {
  const current = getLevelById(currentId);
  const next = getNextLevel(currentId);
  if (!next) {
    return { current, next: null, percent: 100, remaining: 0 };
  }
  const span = Math.max(1, next.minDeposit - current.minDeposit);
  const clamped = Math.max(0, depositAmount - current.minDeposit);
  const percent = Math.min(100, Math.round((clamped / span) * 100));
  const remaining = Math.max(0, next.minDeposit - depositAmount);
  return { current, next, percent, remaining };
}

/** Room access rule enforcement helpers (used by UI and server/middleware guards). */
export function canAccessInvestorRoom(levelId: LevelId): boolean {
  return getLevelById(levelId).canAccessInvestorRoom;
}

export function canPostInCommunityRoom(levelId: LevelId): boolean {
  return getLevelById(levelId).communityMode === "participate";
}

export function canMessagePitcher(levelId: LevelId): boolean {
  // Only Elite and Investor users may initiate a conversation from a pitch.
  // Pitchers (Creditor..Achiever) cannot cold-DM investors.
  return getLevelById(levelId).canAccessInvestorRoom;
}
