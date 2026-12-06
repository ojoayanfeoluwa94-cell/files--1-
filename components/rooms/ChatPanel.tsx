"use client";

import React, { useState } from "react";
import { ShieldAlert, Send } from "lucide-react";
import { APP_CONFIG } from "@/lib/config";
import { ChatMessage } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export interface ChatPanelProps {
  title: string;
  messages: ChatMessage[];
  canPost: boolean;
  readOnlyNotice?: string;
}

export function ChatPanel({
  title,
  messages,
  canPost,
  readOnlyNotice,
}: ChatPanelProps) {
  const [items, setItems] = useState<ChatMessage[]>(messages);
  const [draft, setDraft] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !canPost) return;
    setItems((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        room: prev[0]?.room ?? "community",
        senderName: "Maya Adeyemi (You)",
        senderLevel: "saver",
        senderVerified: false,
        body: trimmed,
        timestamp: "Just now",
      },
    ]);
    setDraft("");
  };

  return (
    <Card padding="md" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-[var(--pp-text)]">{title}</h4>
        <span className="text-[11px] text-[var(--pp-text-muted)]">
          Rate-limited room chat
        </span>
      </div>

      {/* Mandatory scam-safety notice */}
      <div className="flex items-start gap-2 rounded-2xl bg-amber-50 border border-amber-200/80 px-3 py-2 text-xs text-amber-950">
        <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
        <span>{APP_CONFIG.roomSafetyNotice}</span>
      </div>

      <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto pr-1">
        {items.map((msg) => (
          <div
            key={msg.id}
            className="rounded-2xl bg-[var(--pp-cloud-ui)] px-3.5 py-2.5 text-sm"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs text-[var(--pp-text)]">
                  {msg.senderName}
                </span>
                <Badge levelId={msg.senderLevel} showVerified={msg.senderVerified} />
              </div>
              <span className="text-[11px] text-[var(--pp-text-muted)]">
                {msg.timestamp}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--pp-text)]">{msg.body}</p>
          </div>
        ))}
      </div>

      {canPost ? (
        <form onSubmit={handleSend} className="flex items-center gap-2 pt-1">
          <label htmlFor={`chat-${title}`} className="sr-only">
            Message in {title}
          </label>
          <input
            id={`chat-${title}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Share an update or ask a question..."
            className="flex-1 min-h-[44px] rounded-full border border-slate-200 bg-white px-4 text-sm text-[var(--pp-text)] placeholder:text-slate-400"
          />
          <Button type="submit" size="md" variant="primary" aria-label="Send message">
            <Send className="h-4 w-4" />
            Send
          </Button>
        </form>
      ) : (
        <div className="rounded-full bg-slate-100 px-4 py-2.5 text-xs text-[var(--pp-text-muted)] text-center">
          {readOnlyNotice ?? "Read-only mode active for your level."}
        </div>
      )}
    </Card>
  );
}
