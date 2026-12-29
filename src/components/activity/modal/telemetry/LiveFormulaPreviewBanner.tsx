"use client";

import React from "react";
import { Zap } from "lucide-react";
import { LiveFormulaPreviewResult } from "@/lib/domain/sports/liveTelemetryPreview";

interface LiveFormulaPreviewBannerProps {
  preview: LiveFormulaPreviewResult | null;
}

const TONE_TEXT_CLASS: Record<string, string> = {
  default: "text-[var(--color-text-primary)]",
  volt: "text-[var(--color-running)]",
  cyan: "text-[var(--color-cycling)]",
  amber: "text-[var(--color-alert-amber)]",
  red: "text-[var(--color-alert-red)]",
};

const STATUS_BADGE_CLASS: Record<string, string> = {
  volt: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
  cyan: "bg-[var(--color-cycling)]/15 border-[var(--color-cycling)]/30 text-[var(--color-cycling)]",
  amber: "bg-amber-500/15 border-amber-500/30 text-amber-400",
  red: "bg-rose-500/15 border-rose-500/30 text-rose-400",
};

export function LiveFormulaPreviewBanner({ preview }: LiveFormulaPreviewBannerProps) {
  if (!preview) return null;

  return (
    <div className="mt-2 px-2.5 py-2 rounded-lg bg-[var(--color-surface-muted)]/70 border border-[var(--color-cycling)]/30 flex flex-wrap items-center justify-between gap-2 font-mono animate-in fade-in duration-150">
      <div className="flex flex-wrap items-center gap-3 text-[10px]">
        <span className="inline-flex items-center gap-1 font-bold text-[var(--color-cycling)]">
          <Zap className="w-3 h-3" />
          <span>Live:</span>
        </span>
        {preview.metrics.map((m) => (
          <span key={m.label} className="text-[var(--color-text-secondary)]">
            {m.label}:{" "}
            <strong className={`font-tabular ${TONE_TEXT_CLASS[m.tone || "default"]}`}>
              {m.value}
            </strong>
          </span>
        ))}
      </div>

      <span
        className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${
          STATUS_BADGE_CLASS[preview.statusTone]
        }`}
      >
        {preview.statusText}
      </span>
    </div>
  );
}
