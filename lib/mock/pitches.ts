import { canAccessInvestorRoom } from "../levels";
import { ChatMessage, LevelId, PitchPost } from "../types";

const COMMUNITY_PITCHES: PitchPost[] = [
  {
    id: "pitch-c-1",
    room: "community",
    authorName: "Tunde Bakare",
    authorLevel: "builder",
    authorVerified: false,
    title: "Cold-chain solar lockers for local farm markets",
    summary: "Pay-per-crate cooling hubs cutting post-harvest spoilage for 40 market stalls.",
    category: "Climate & Logistics",
    stage: "Early revenue",
    need: "Funding",
    attachmentLabel: "Unit economics sheet (mock)",
    postedAt: "2h ago",
  },
  {
    id: "pitch-c-2",
    room: "community",
    authorName: "Amara Okafor",
    authorLevel: "achiever",
    authorVerified: false,
    title: "Shared pharmacy inventory network",
    summary: "Real-time stock matching so neighbourhood clinics never run dry on essentials.",
    category: "Healthcare",
    stage: "Prototype",
    need: "Partner",
    postedAt: "5h ago",
  },
];

const INVESTOR_PITCHES: PitchPost[] = [
  {
    id: "pitch-i-1",
    room: "investor",
    authorName: "Kofi Mensah",
    authorLevel: "elite",
    authorVerified: true,
    title: "Cross-border supplier settlement rails",
    summary: "Batch invoice clearing for regional textile importers with transparent FX spreads.",
    category: "B2B Infrastructure",
    stage: "Growing",
    need: "Partner",
    attachmentLabel: "Data room index (mock)",
    postedAt: "1h ago",
  },
  {
    id: "pitch-i-2",
    room: "investor",
    authorName: "Nadia Vance",
    authorLevel: "investor",
    authorVerified: true,
    title: "Grid-scale battery leasing co-op",
    summary: "Structured equipment notes backed by commercial rooftop solar contracts.",
    category: "Energy",
    stage: "Growing",
    need: "Advice",
    postedAt: "Yesterday",
  },
];

const COMMUNITY_CHAT: ChatMessage[] = [
  {
    id: "msg-c-1",
    room: "community",
    senderName: "Tunde Bakare",
    senderLevel: "builder",
    senderVerified: false,
    body: "Happy to share our pilot maintenance numbers with anyone evaluating hardware leases.",
    timestamp: "10:14 AM",
  },
  {
    id: "msg-c-2",
    room: "community",
    senderName: "Seyi Ogun",
    senderLevel: "saver",
    senderVerified: false,
    body: "How long did it take to sign your first ten market vendors?",
    timestamp: "10:18 AM",
  },
];

const INVESTOR_CHAT: ChatMessage[] = [
  {
    id: "msg-i-1",
    room: "investor",
    senderName: "Nadia Vance",
    senderLevel: "investor",
    senderVerified: true,
    body: "Reviewing three Community Room climate pitches this afternoon. Clean unit metrics so far.",
    timestamp: "09:42 AM",
  },
];

/**
 * Guarded selector: Creditor to Achiever never receive Investor Room posts or messages.
 */
export function getVisiblePitchesForLevel(levelId: LevelId): {
  communityPitches: PitchPost[];
  investorPitches: PitchPost[] | null;
} {
  return {
    communityPitches: COMMUNITY_PITCHES,
    investorPitches: canAccessInvestorRoom(levelId) ? INVESTOR_PITCHES : null,
  };
}

export function getVisibleChatForLevel(levelId: LevelId): {
  communityMessages: ChatMessage[];
  investorMessages: ChatMessage[] | null;
} {
  return {
    communityMessages: COMMUNITY_CHAT,
    investorMessages: canAccessInvestorRoom(levelId) ? INVESTOR_CHAT : null,
  };
}
