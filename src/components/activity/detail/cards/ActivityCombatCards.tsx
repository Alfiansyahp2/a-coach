import React from "react";
import { Activity } from "@/types";
import { HeartPulse, ShieldAlert, Swords, Timer } from "lucide-react";

interface ActivityCombatCardsProps {
  activity: Activity;
  telemetryData?: Record<string, any>;
}

export function ActivityCombatCards({
  activity,
  telemetryData = {},
}: ActivityCombatCardsProps) {
  const rounds = Number(telemetryData.roundsCount || telemetryData.rounds || 0);
  const roundMin = Number(telemetryData.roundDurationMinutes || 3);
  const isGi = Boolean(telemetryData.isGiBjj);
  const durationMin = Math.round((activity.moving_time_seconds || 0) / 60);
  const activeMin = rounds > 0 ? rounds * roundMin : durationMin;
  const giFactor = isGi ? 1.25 : 1.0;
  const combatStrain = Math.round(activeMin * 10 * giFactor);

  const norm = (activity.sport_type || "").toUpperCase();
  const isHeadImpactSport =
    norm.includes("BOXING") || norm.includes("MMA") || norm.includes("MUAY");
  const scat6Flag = isHeadImpactSport && rounds >= 5;

  return (
    <section className="space-y-4 font-mono">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
        <span className="flex items-center gap-2">
          <Swords className="w-4 h-4 text-[var(--color-running)]" />
          <span>Combat &amp; Martial Arts Telemetry (Round &amp; SCAT6 Guard)</span>
        </span>
        {isGi && (
          <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-cycling)]/15 border border-[var(--color-cycling)]/30 text-[var(--color-cycling)] font-bold">
            Gi Grip Multiplier: 1.25×
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Volume Ronde</span>
            <Timer className="w-4 h-4 text-[var(--color-cycling)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-cycling)]">
            {rounds > 0 ? `${rounds} Ronde` : `${durationMin} mnt`}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {rounds > 0 ? `${roundMin} mnt/ronde (${activeMin} mnt aktif)` : "Sesi Bela Diri"}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Combat Strain</span>
            <Swords className="w-4 h-4 text-[var(--color-running)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-running)]">
            {combatStrain} AU
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {isGi ? "Termasuk kelelahan isometrik Gi 1.25×" : "Beban glikolitik & kontak ronde"}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Puncak Kardio</span>
            <HeartPulse className="w-4 h-4 text-[var(--color-alert-red)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-text-primary)]">
            {activity.max_heartrate ? `${Math.round(activity.max_heartrate)} bpm` : "—"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Avg HR: {activity.average_heartrate ? `${Math.round(activity.average_heartrate)} bpm` : "Tidak ada sensor"}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Protokol SCAT6</span>
            <ShieldAlert className={`w-4 h-4 ${scat6Flag ? "text-[var(--color-alert-amber)]" : "text-[var(--color-running)]"}`} />
          </div>
          <div className={`text-2xl font-bold font-tabular ${scat6Flag ? "text-[var(--color-alert-amber)]" : "text-[var(--color-running)]"}`}>
            {scat6Flag ? "CEK GEJALA" : "CLEAR"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {scat6Flag
              ? "≥5 ronde kontak penuh: pantau pusing/keseimbangan 24 jam"
              : "Tidak ada indikasi paparan benturan berlebih"}
          </p>
        </div>
      </div>
    </section>
  );
}
