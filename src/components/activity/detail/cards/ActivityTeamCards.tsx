import React from "react";
import { Activity } from "@/types";
import { Activity as ActivityIcon, Flame, ShieldAlert, Trophy, Zap } from "lucide-react";

interface ActivityTeamCardsProps {
  activity: Activity;
  telemetryData?: Record<string, any>;
}

export function ActivityTeamCards({
  activity,
  telemetryData = {},
}: ActivityTeamCardsProps) {
  const sprints = Number(telemetryData.sprintCount || 0);
  const hsrMeters = Number(telemetryData.highSpeedRunningMeters || 0);
  const durationMin = Math.round((activity.moving_time_seconds || 0) / 60) || 60;

  const playerLoad = Math.round(durationMin * 8.5 + sprints * 4.2 + hsrMeters * 0.15);
  const hsrDensity = durationMin > 0 ? (hsrMeters / durationMin).toFixed(1) : "0.0";
  const hamstringRisk = hsrMeters > 800 || sprints > 25;

  return (
    <section className="space-y-4 font-mono">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
        <span className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[var(--color-alert-amber)]" />
          <span>Team Field &amp; Court Telemetry (Catapult PlayerLoad &amp; Bradley HSR)</span>
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-surface-card)] border border-[var(--color-border)]">
          Durasi: {durationMin} mnt
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">PlayerLoad (AU)</span>
            <ActivityIcon className="w-4 h-4 text-[var(--color-alert-amber)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-alert-amber)]">
            {playerLoad} AU
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Estimasi beban akselerasi tri-aksial lapangan
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">High-Speed Running</span>
            <Flame className="w-4 h-4 text-[var(--color-cycling)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-cycling)]">
            {hsrMeters} m
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Densitas HSR: <strong className="text-[var(--color-text-primary)]">{hsrDensity} m/mnt</strong>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Sprint Eksplosif</span>
            <Zap className="w-4 h-4 text-[var(--color-running)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-running)]">
            {sprints}×
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Akselerasi &amp; deselerasi kecepatan tinggi
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Hamstring Guard</span>
            <ShieldAlert className={`w-4 h-4 ${hamstringRisk ? "text-[var(--color-alert-amber)]" : "text-[var(--color-running)]"}`} />
          </div>
          <div className={`text-2xl font-bold font-tabular ${hamstringRisk ? "text-[var(--color-alert-amber)]" : "text-[var(--color-running)]"}`}>
            {hamstringRisk ? "ELEVATED" : "OPTIMAL"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {hamstringRisk
              ? "Paparan sprint/HSR tinggi: prioritaskan Nordic eccentric recovery"
              : "Rasio sprint berada pada zona adaptasi aman"}
          </p>
        </div>
      </div>
    </section>
  );
}
