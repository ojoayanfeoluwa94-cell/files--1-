"use client";

import React, { useState } from "react";
import { Bookmark, Flag, HeartHandshake, MessageSquare, Paperclip } from "lucide-react";
import { canMessagePitcher } from "@/lib/levels";
import { LevelId, PitchPost } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export interface PitchCardProps {
  pitch: PitchPost;
  viewerLevelId: LevelId;
  onAction?: (message: string) => void;
}

export function PitchCard({ pitch, viewerLevelId, onAction }: PitchCardProps) {
  const [saved, setSaved] = useState(Boolean(pitch.saved));
  const [interested, setInterested] = useState(Boolean(pitch.interested));
  const [reported, setReported] = useState(false);

  const investorActionsAllowed = canMessagePitcher(viewerLevelId);

  return (
    <Card padding="md" className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-[var(--pp-text)]">
            {pitch.authorName}
          </span>
          <Badge levelId={pitch.authorLevel} showVerified={pitch.authorVerified} />
          <span className="text-xs text-[var(--pp-text-muted)]">· {pitch.postedAt}</span>
        </div>
        <span className="rounded-full bg-[var(--pp-cloud-ui)] px-2.5 py-1 text-xs font-medium text-[var(--pp-navy)]">
          {pitch.need}
        </span>
      </div>

      <div>
        <h4 className="text-base font-semibold text-[var(--pp-text)] leading-snug">
          {pitch.title}
        </h4>
        <p className="text-sm text-[var(--pp-text-muted)] mt-1">{pitch.summary}</p>
      </div>

      <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--pp-text-muted)]">
        <span className="rounded-full border border-slate-200 px-2.5 py-0.5">
          {pitch.category}
        </span>
        <span className="rounded-full border border-slate-200 px-2.5 py-0.5">
          Stage: {pitch.stage}
        </span>
        <span className="rounded-full border border-slate-200 px-2.5 py-0.5">
          Room only
        </span>
        {pitch.attachmentLabel && (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[var(--pp-navy)]">
            <Paperclip className="h-3 w-3" />
            {pitch.attachmentLabel}
          </span>
        )}
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
        {investorActionsAllowed ? (
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant={saved ? "mint" : "secondary"}
              onClick={() => {
                setSaved((s) => !s);
                onAction?.(!saved ? "Pitch saved to your pipeline" : "Removed from saved pitches");
              }}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {saved ? "Saved" : "Save"}
            </Button>
            <Button
              size="sm"
              variant={interested ? "primary" : "secondary"}
              onClick={() => {
                setInterested((v) => !v);
                onAction?.("Interest recorded for pitcher review");
              }}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              {interested ? "Interest sent" : "Express interest"}
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() =>
                onAction?.(`Conversation request sent to ${pitch.authorName} (they can accept or decline)`)
              }
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Message pitcher
            </Button>
          </div>
        ) : (
          <p className="text-xs text-[var(--pp-text-muted)]">
            No cold DMs: verified investors initiate private chats via Message pitcher.
          </p>
        )}

        <button
          type="button"
          disabled={reported}
          onClick={() => {
            setReported(true);
            onAction?.("Pitch flagged for moderation review");
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--pp-text-muted)] hover:text-[var(--pp-danger)] disabled:opacity-50 cursor-pointer"
        >
          <Flag className="h-3.5 w-3.5" />
          {reported ? "Reported" : "Report"}
        </button>
      </div>
    </Card>
  );
}
