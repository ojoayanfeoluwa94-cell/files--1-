export type LevelId =
  | "creditor"
  | "saver"
  | "builder"
  | "grower"
  | "achiever"
  | "elite"
  | "investor";

export type RoomId = "community" | "investor";

export interface LevelConfig {
  id: LevelId;
  order: number;
  name: string;
  /** Minimum total deposits required (in configured currency units). */
  minDeposit: number;
  /** False when marked TODO(owner); true only for confirmed thresholds (Creditor=0, Investor=10M). */
  thresholdConfirmed: boolean;
  /** Primary brand accent hex for this level. */
  color: string;
  /** Accessible badge background + text colours (>= 4.5:1 contrast). */
  badgeBg: string;
  badgeText: string;
  perks: string[];
  summary: string;
  canAccessInvestorRoom: boolean;
  communityMode: "participate" | "readonly";
  verifiedEligible: boolean;
}

export interface TransactionItem {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  type: "debit" | "credit";
  dateLabel: string;
  isoDate: string;
  iconKey: "netflix" | "salary" | "starbucks" | "uber" | "groceries" | "transfer" | "utility" | "savings";
  status: "Completed" | "Pending";
  accountName: string;
}

export type AnalyticsTabId = "spending" | "income" | "savings" | "goals";

export interface DonutSlice {
  id: string;
  label: string;
  percentage: number;
  amount: number;
  color: string;
}

export interface TrendBarPoint {
  month: string;
  amount: number;
  barType: "coral" | "blue";
}

export interface AnalyticsTabDataset {
  tabId: AnalyticsTabId;
  title: string;
  centerLabel: string;
  totalAmount: number;
  slices: DonutSlice[];
  insightTitle: string;
  insightBody: string;
  trendTitle: string;
  trendPoints: TrendBarPoint[];
  activeMonth: string;
}

export type PitchNeed = "Funding" | "Partner" | "Advice";
export type PitchStage = "Idea" | "Prototype" | "Early revenue" | "Growing";

export interface PitchPost {
  id: string;
  room: RoomId;
  authorName: string;
  authorLevel: LevelId;
  authorVerified: boolean;
  title: string;
  summary: string;
  category: string;
  stage: PitchStage;
  need: PitchNeed;
  attachmentLabel?: string;
  postedAt: string;
  saved?: boolean;
  interested?: boolean;
}

export interface ChatMessage {
  id: string;
  room: RoomId;
  senderName: string;
  senderLevel: LevelId;
  senderVerified: boolean;
  body: string;
  timestamp: string;
}

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: "Page" | "Action" | "Transaction" | "Room";
  href?: string;
  actionId?: "add-money" | "send" | "convert" | "rooms";
}
