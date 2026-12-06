import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Car,
  Coffee,
  PiggyBank,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { formatCurrency } from "@/lib/config";
import { TransactionItem } from "@/lib/types";

export interface TransactionRowProps {
  transaction: TransactionItem;
  hidden?: boolean;
  highlighted?: boolean;
}

function TransactionAvatar({ iconKey }: { iconKey: TransactionItem["iconKey"] }) {
  switch (iconKey) {
    case "netflix":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-[#E50914] font-bold text-lg select-none"
        >
          N
        </span>
      );
    case "salary":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--pp-blue)] text-white"
        >
          <Briefcase className="h-5 w-5" />
        </span>
      );
    case "starbucks":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00704A] text-white"
        >
          <Coffee className="h-5 w-5" />
        </span>
      );
    case "uber":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[var(--pp-navy)]"
        >
          <Car className="h-5 w-5" />
        </span>
      );
    case "groceries":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--pp-tint-blue)] text-[var(--pp-blue)]"
        >
          <ShoppingBag className="h-5 w-5" />
        </span>
      );
    case "savings":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D1FAE5] text-[var(--pp-navy)]"
        >
          <PiggyBank className="h-5 w-5" />
        </span>
      );
    case "utility":
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700"
        >
          <Zap className="h-5 w-5" />
        </span>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[var(--pp-navy)]"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>
      );
  }
}

export function TransactionRow({
  transaction,
  hidden = false,
  highlighted = false,
}: TransactionRowProps) {
  const isCredit = transaction.type === "credit";
  const amountText = hidden
    ? `${isCredit ? "+ " : "- "}••••`
    : formatCurrency(transaction.amount, { showSign: true });

  return (
    <div
      className={[
        "flex items-center justify-between gap-3 py-3.5 px-1 transition-colors",
        highlighted ? "bg-[var(--pp-tint-blue)]/40 rounded-xl px-2" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-3 min-w-0">
        <TransactionAvatar iconKey={transaction.iconKey} />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[var(--pp-text)] truncate">
            {transaction.merchant}
          </p>
          <p className="text-xs text-[var(--pp-text-muted)] truncate">
            {transaction.category}
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <p
          className={[
            "text-[15px] font-semibold tabular-nums",
            isCredit ? "text-[var(--pp-navy)]" : "text-[var(--pp-text)]",
          ].join(" ")}
        >
          {amountText}
        </p>
        <p className="text-xs text-[var(--pp-text-muted)]">{transaction.dateLabel}</p>
      </div>
    </div>
  );
}
