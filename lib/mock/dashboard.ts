import { LevelId, SearchEntry } from "../types";

export interface UserProfileMock {
  name: string;
  firstName: string;
  handle: string;
  greetingLine: string;
  defaultLevel: LevelId;
  totalBalance: number;
  monthChangePercent: number;
  depositRoomCount: number;
}

export const MOCK_USER: UserProfileMock = {
  name: "Maya Adeyemi",
  firstName: "Maya",
  handle: "@maya.adeyemi",
  greetingLine: "Let's build your brighter future",
  defaultLevel: "saver",
  totalBalance: 12480.5,
  monthChangePercent: 12.6,
  depositRoomCount: 3,
};

/**
 * Sample deposit amounts used when previewing each level in the dev-only
 * level switcher so progress bars and level cards render realistic figures.
 */
export const MOCK_DEPOSIT_BY_LEVEL: Record<LevelId, number> = {
  creditor: 1_850,
  saver: 12_480.5,
  builder: 125_000,
  grower: 480_000,
  achiever: 2_600_000,
  elite: 6_750_000,
  investor: 12_400_000,
};

export const MOCK_SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: "cmd-home",
    title: "Home dashboard",
    subtitle: "Balance, quick actions, and recent activity",
    category: "Page",
    href: "/",
  },
  {
    id: "cmd-analytics",
    title: "Analytics",
    subtitle: "Spending, income, savings, and goals",
    category: "Page",
    href: "/analytics",
  },
  {
    id: "cmd-onboarding",
    title: "Onboarding preview",
    subtitle: "3-step welcome flow",
    category: "Page",
    href: "/onboarding",
  },
  {
    id: "cmd-add-money",
    title: "Add money",
    subtitle: "Deposit into your PayPulse balance (mock)",
    category: "Action",
    actionId: "add-money",
  },
  {
    id: "cmd-send",
    title: "Send payment",
    subtitle: "Transfer to a payee or room (mock)",
    category: "Action",
    actionId: "send",
  },
  {
    id: "cmd-convert",
    title: "Convert funds",
    subtitle: "Move between currencies or rooms (mock)",
    category: "Action",
    actionId: "convert",
  },
  {
    id: "cmd-tx-netflix",
    title: "Netflix",
    subtitle: "Subscription · Today",
    category: "Transaction",
    href: "/?highlight=tx-1",
  },
  {
    id: "cmd-tx-salary",
    title: "Salary",
    subtitle: "Income · Aug 18, 2026",
    category: "Transaction",
    href: "/?highlight=tx-2",
  },
];
