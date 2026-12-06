---
name: paypulse-website
description: Build the Paypulse online banking website and web app, a level-based bank with banking, analytics, loans, payments, crypto and two pitch chat rooms. Use this skill whenever the user mentions Paypulse, the Paypulse website, banking dashboard, levels (Creditor to Investor), the pitch or investor rooms, or asks to build, extend, restyle or fix any Paypulse page or component, even if they do not say "skill". Covers product scope, level-based access rules, page specs, brand tokens (colour, type, shapes), Mercury-inspired UX patterns, compliance guardrails and a build checklist.
---

# Paypulse website

Paypulse is an online bank with two experiences in one product: a **user experience** (save, spend, borrow, pay, grow) and an **investor experience** (meet other investors, notice pitches, invest). Deposits unlock levels, and levels unlock rooms.

Brand line: **Save big. Rise higher. Pitch freely.**
Brand promise: *Bank with us, and doors open.*

Read this whole file before building. Read `references/tokens.css` before writing any styles.

---

## 1. Inputs to confirm (ask once, then proceed with defaults)

If the user has not said, assume these and state the assumptions in one line:

| Item | Default |
|---|---|
| Stack | Next.js (App Router) + TypeScript + Tailwind CSS, Recharts for charts, lucide-react for icons |
| Data | Mocked, typed data layer in `/lib/mock`, so a real API can replace it later |
| Currency | Configurable in `/lib/config.ts`. Do not hard-code `$` or `₦` in components |
| Level thresholds | Only the Investor threshold is known: **10,000,000 and above**. Other thresholds are placeholders in `/lib/levels.ts` marked `TODO(owner)` |
| Real money | Never. This is a prototype: no real payments, no real crypto wallets, no real KYC |

Brand assets (logo files, brand board) should be in `/public/brand/`. **Use the supplied logo and P-mark files as they are. Never redraw or approximate the logo.** If no asset exists, use a plain text wordmark "PayPulse" in Outfit and leave a `TODO` for the real logo.

---

## 2. Levels and access rules

Seven levels, in order:

| # | Level | Room access |
|---|---|---|
| 1 | Creditor | Community Room |
| 2 | Saver | Community Room |
| 3 | Builder | Community Room |
| 4 | Grower | Community Room |
| 5 | Achiever | Community Room |
| 6 | Elite | Investor Room, plus read access to Community Room |
| 7 | Investor | Investor Room, plus read access to Community Room |

- Level is **determined by total deposits**. Investor level is automatic at 10M and above.
- Store thresholds in one config file (`/lib/levels.ts`) as `{ id, name, minDeposit, color, perks[] }`. Everything else reads from it.
- Show the user's current level, progress to the next level, and what the next level unlocks. Make this prominent on the dashboard.

### Room rules (enforce in middleware and in UI)

- **Community Room** (Creditor to Achiever): chat and pitch. Posts are visible to Elite and Investor users.
- **Investor Room** (Elite and Investor): dialogue and pitching between investors. Creditor to Achiever users cannot see it and should not see its content or member list. Show a locked state that explains how to reach Elite.
- **Oversight**: Elite and Investor users can browse the Community Room feed in read-only mode and act on posts (see below).
- **No cold DMs**: pitchers do not message investors. An investor opens a private conversation from a pitch via **Message pitcher**. The pitcher sees who reached out and can accept, decline or report.
- Pitch post fields: title, one-line summary, category, stage, what you need (funding, partner, advice), optional attachments, visibility (room only).
- Investor actions on a pitch: **Save**, **Express interest**, **Message pitcher**, **Report**.
- Add moderation basics from the start: report button, blocked-user list, rate limits on posting, and a visible scam-safety notice ("Never send money to someone you met in a room").
- Verified badges: show a verified marker for Elite and Investor members once verified (mock for now).

---

## 3. Scope: pages and features

Build in this order. Each item lists what the page must contain.

1. **Onboarding and auth**: three-step onboarding (screen 1: "Save Big / Rise Higher, Pitch Freely."), sign up, log in, passkey and OTP placeholders.
2. **Dashboard (home)**: greeting, total balance card with change vs last month, quick actions (Add money, Send, Convert, More), level card with progress, recent transactions, a short pitch-room highlight.
3. **Accounts and deposit rooms**: create deposit rooms with no ceiling, name them, set goals, see each room's balance. Deposits feed the user's level.
4. **Analytics**: tabs for Spending, Income, Savings, Goals. Donut chart with category breakdown, monthly trend bars, an insight banner ("You're 12% under budget"), date range switcher.
5. **Loans**: eligibility summary tied to level, loan calculator, active loans, repayment schedule, apply flow (mock). Show cost clearly: rate, total repayable, due dates.
6. **Payments**: send money, bill pay, scheduled payments, beneficiaries, receipts. Include a universal search/command bar (see Mercury patterns).
7. **Payment methods and cards**: virtual and physical cards, freeze, limits, add bank account, add card. Card visuals use the brand gradient.
8. **Crypto**: portfolio, buy, sell, swap, price list, transaction history. Always show a risk notice. No profit promises.
9. **Rooms**: Community Room and Investor Room (see section 2). Feed of pitches, chat, pitch composer, saved pitches, conversations.
10. **Profile and security**: level history, verification status, passkeys, device list, notification settings, limits.
11. **Marketing site**: landing page, levels page, how it works, security, pricing or fees, FAQ, footer with disclaimers.

Investor-only extras worth building after the core: an investor directory, a pitch pipeline (saved, in conversation, passed), and simple tools such as a SAFE or term-sheet explainer, which Mercury also offers as free tools.

---

## 4. Layout

### Web app (desktop)
- Left sidebar: Home, Analytics, Payments, Cards, Loans, Crypto, Rooms, Profile. Collapsible.
- Top bar: universal search, notifications, level badge, avatar.
- Content: max width about 1200px, generous spacing, one primary focus per screen.

### Mobile
Follow the reference interface closely:
- Bottom tab bar: Home, Analytics, **centre pulse button** (circular, brand blue, contains the pulse mark; opens quick actions), Cards, Profile.
- Top row: pulse mark and "Good morning" with a short motivating line, search and bell buttons on the right.
- Balance card: deep blue, rounded, small eye icon to hide balance, change pill ("+12.6% vs last month").
- Quick actions: four rounded square buttons with labels beneath (Add money, Send, Convert, More). Each button uses a different soft tint, the last one coral.
- Transactions: grouped list in a white rounded card, icon left, name and category, amount and date right. Income shows with a plus.
- Analytics: segmented pill tabs, donut chart with total in the centre, two-column legend with percentages, insight banner, bar trend with a highlighted tooltip on the latest month.

Layout is responsive: the same components must work from 360px to 1440px.

---

## 5. Brand and visual style

The look must match the Paypulse brand board and the reference mobile UI. Tokens are in `references/tokens.css`.

### Colour
Four brand colours plus neutrals. Hex values are approximate, taken from the brand images. If the brand board file is in `/public/brand/`, sample exact values from it and update `tokens.css`.

- **Royal blue** `#2563EB`: primary actions, active states, app icon, hero backgrounds
- **Deep blue** `#1E3A9F`: balance card, onboarding screen, dark surfaces on blue
- **Coral** `#FF6B6B`: secondary accent, highlights, the last quick action, trend bars, pattern backgrounds
- **Mint** `#2DD4A7`: signature accent from the logo mark, success states, pattern backgrounds, level and investor highlights
- **Navy** `#0F172A`: dark sections, typography panels, investor room surfaces
- **Cloud** `#F1F5FB`: page background for light screens

Card gradient: blue to purple to coral, soft and diagonal, like the VISA card artwork.

Contrast rules: white text on mint fails accessibility. On mint, use navy text. On coral, use navy or white only at large sizes. Check every pairing.

### Typography
- **Outfit** (Google Fonts): UI, headings, body, numbers. Weights 400, 500, 600.
- **Editor's Note** (italic serif): **only** for brand statements such as "Save big. Rise higher. Pitch freely." in heroes and onboarding. Keep it large and tight. Editor's Note is a licensed font: if the licence is not available in the project, use **Instrument Serif Italic** as the fallback and leave a `TODO(owner)` to swap it.
- Balances and amounts: large, medium weight, with decimals smaller (as in `$12,480.50`), tabular numbers.
- Sentence case everywhere. No all-caps labels.

### Shapes and components
- Large corner radius: cards 20 to 28px, buttons fully pill-shaped, inputs 14 to 16px.
- Soft, low shadows. White cards on Cloud background.
- The Paypulse **P mark** and its slanted parallelogram "room" shape are brand graphics. Use them as: repeated background pattern (mint on mint-dark, coral on blue), large cropped shapes behind cards, and the loader. Do not distort them.
- Brand feel: confident, modern, welcoming. Energetic colour with serious banking clarity.

### Motion
- One memorable moment: the pulse line drawing itself on the landing hero or onboarding.
- Motion that responds to actions (balance count-up on load, progress bar fill on level card, card flip) is welcome. No scattered fade-in on every section.
- Respect `prefers-reduced-motion`.

---

## 6. Mercury-inspired patterns (structure only)

Reference: https://mercury.com/ (reviewed for UX patterns). **Borrow structure and interaction ideas. Do not copy Mercury's text, images, illustrations, logo or exact layout.**

- **Mega-menu navigation** grouped by theme (Banking, Cards and spend, Payments, Intelligence). Paypulse groups: Bank, Levels, Pay, Crypto, Rooms.
- **Hero with a single action**: email field and "Open account" plus a secondary "Launch demo". Paypulse: "Open account" plus "Try the demo", where the demo is a fully mocked dashboard with sample data.
- **Universal search bar**: find any transaction, payee or card, or jump straight to creating a payment or transfer. Open with a keyboard shortcut (Cmd/Ctrl + K).
- **Total visibility**: one snapshot of all funds and money in and out.
- **Create cards in a couple of clicks**: instant virtual cards with limits and labels.
- **Automations**: scheduled transfers, auto-save rules, auto-categorised transactions.
- **Permissions and controls**: lock, limit and approve toggles in plain language.
- **Stat strip** (users, volume, rating) using real numbers only. Leave placeholders marked `TODO(owner)` until real figures exist.
- **Security section**: passkeys, fraud alerts, device controls. Do not claim deposit insurance, partner banks or licences unless the owner supplies them.
- **Footer disclaimers** stating exactly what Paypulse is and who provides banking services. Use a clearly marked placeholder until the owner provides legal wording.
- **Tools section** for investors: investor database, pitch templates, simple calculators.

---

## 7. Copy rules

- Plain language, active voice, sentence case.
- Buttons say exactly what happens: "Add money", "Send payment", "Message pitcher", not "Submit".
- Keep one action name across the whole flow. The button "Send payment" leads to a toast "Payment sent".
- Errors say what went wrong and how to fix it. They do not apologise.
- Empty states invite action: "No pitches yet. Post your idea and investors can find it."
- Use the brand lines in heroes and onboarding. Do not invent guarantees ("Get funded", "Guaranteed returns").
- Level names always capitalised: Creditor, Saver, Builder, Grower, Achiever, Elite, Investor.

---

## 8. Compliance and safety guardrails

Paypulse handles money and connects pitchers with investors. Build these in from the start:

- Mark the product clearly as a prototype until real licensing and a regulated banking partner are in place. Never imply real deposits are protected.
- Crypto screens: risk warning, no promises of profit, clear fees.
- Pitch rooms: notice that posts are not investment advice or offers; investors do their own checks.
- Show fees, rates and totals before any money action. Confirm before sending.
- Mask sensitive data by default (balances can be hidden, card numbers masked).
- Never store real card numbers, ID numbers or credentials in mock data or logs.
- Accessibility is required: keyboard focus visible, labels on all inputs, minimum 4.5:1 text contrast, tap targets at least 44px.

---

## 9. Build process

1. **Plan** (short): confirm stack and assumptions, list the pages you will build this pass, state the token plan.
2. **Foundation**: install fonts, load `references/tokens.css`, configure Tailwind to read the tokens, create `/lib/levels.ts`, `/lib/config.ts`, and the mock data layer.
3. **Shared components**: Button, Input, Card, Badge (level), Tabs (pill), BalanceCard, QuickAction, TransactionRow, DonutChart, TrendBars, InsightBanner, LevelProgress, RoomLockedState, PitchCard, ChatPanel, PulseLoader, BottomNav, Sidebar, CommandBar.
4. **Pages** in the order from section 3. Complete each page on mobile and desktop before the next.
5. **Access control**: route guards by level, tested with a level switcher in a dev-only panel so every level can be previewed.
6. **Verify**: run build and lint, check mobile (360px), tablet and desktop, keyboard navigation, contrast, and reduced motion. Take screenshots and compare with the reference UI and brand board. Fix differences before reporting done.
7. **Report**: summarise what was built, what is mocked, and the open `TODO(owner)` items (thresholds, licences, legal text, real stats, font licence).

### Acceptance checklist
- [ ] Mobile home screen matches the reference: balance card, four quick actions, transactions, centre pulse button
- [ ] Analytics screen has tabs, donut, legend, insight banner and trend bars
- [ ] All seven levels exist, driven by one config file
- [ ] Creditor to Achiever cannot see the Investor Room; Elite and Investor can read the Community Room
- [ ] No way for a pitcher to cold message an investor
- [ ] Brand colours, Outfit and the serif italic are used as specified
- [ ] No Mercury text, images or logo copied
- [ ] No unsupported claims about insurance, licences or returns
- [ ] Passes keyboard, contrast and responsive checks
