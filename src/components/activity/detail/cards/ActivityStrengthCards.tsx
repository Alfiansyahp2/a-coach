import React from "react";
import { Activity, User } from "@/types";
import { Dumbbell, Flame, Gauge, ShieldAlert } from "lucide-react";

interface ActivityStrengthCardsProps {
  activity: Activity;
  user?: User | null;
  telemetryData?: Record<string, any>;
}

export function ActivityStrengthCards({
  activity,
  user,
  telemetryData = {},
}: ActivityStrengthCardsProps) {
  const sets = Number(telemetryData.setsCount || telemetryData.sets || 0);
  const reps = Number(telemetryData.repsPerSet || telemetryData.reps || 0);
  const weight = Number(telemetryData.weightKg || telemetryData.weight_kg || 0);
  const rpe = Number(telemetryData.sessionRpe || telemetryData.rpe || 7.5);

  const tonnage = sets > 0 && reps > 0 && weight > 0 ? Math.round(sets * reps * weight) : 0;
  const est1RM =
    weight > 0 && reps > 0
      ? reps === 1
        ? weight
        : reps < 37
        ? weight / (1.0278 - 0.0278 * reps)
        : weight * (1 + reps / 30)
      : 0;
  const pct1RM = est1RM > 0 ? Math.min(99, (weight / est1RM) * 100) : 70;
  const inol = sets > 0 && reps > 0 ? (sets * reps) / Math.max(1, 100 - pct1RM) : 0;

  const bw = user?.weight_kg || 65;
  const bwRatio = tonnage > 0 && bw > 0 ? (tonnage / bw).toFixed(1) : "—";
  const durationMin = Math.round((activity.moving_time_seconds || 0) / 60);

  const inolStatus =
    inol === 0
      ? { label: "Menunggu Set/Reps", tone: "text-[var(--color-text-muted)]" }
      : inol < 0.4
      ? { label: "Underload / Teknik", tone: "text-[var(--color-cycling)]" }
      : inol <= 1.2
      ? { label: "Optimal Stimulus", tone: "text-[var(--color-running)]" }
      : inol <= 2.0
      ? { label: "High CNS Strain", tone: "text-[var(--color-alert-amber)]" }
      : { label: "Overload (>2.0)", tone: "text-[var(--color-alert-red)]" };

  return (
    <section className="space-y-4 font-mono">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
        <span className="flex items-center gap-2">
          <Dumbbell className="w-4 h-4 text-[var(--color-endurance)]" />
          <span>Strength &amp; Power Telemetry (Brzycki &amp; Sheiko INOL)</span>
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-surface-card)] border border-[var(--color-border)]">
          Durasi: {durationMin} mnt • RPE {rpe}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Total Tonase</span>
            <Dumbbell className="w-4 h-4 text-[var(--color-endurance)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-running)]">
            {tonnage > 0 ? `${tonnage.toLocaleString("id-ID")} kg` : "—"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {sets > 0 ? `${sets} set × ${reps} reps × ${weight} kg` : "Catat set & beban untuk hitung tonase"}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Est. 1RM (Brzycki)</span>
            <Gauge className="w-4 h-4 text-[var(--color-cycling)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-cycling)]">
            {est1RM > 0 ? `${est1RM.toFixed(1)} kg` : "—"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Rasio Tonase / BB: <strong className="text-[var(--color-text-primary)]">{bwRatio}x BW</strong>
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Sheiko INOL</span>
            <Flame className="w-4 h-4 text-[var(--color-alert-amber)]" />
          </div>
          <div className={`text-3xl font-bold font-tabular ${inolStatus.tone}`}>
            {inol > 0 ? inol.toFixed(2) : "—"}
          </div>
          <p className={`text-[11px] font-semibold ${inolStatus.tone}`}>{inolStatus.label}</p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">CNS &amp; Tendon Guard</span>
            <ShieldAlert className="w-4 h-4 text-[var(--color-alert-amber)]" />
          </div>
          <div className="text-2xl font-bold font-tabular text-[var(--color-text-primary)]">
            {inol > 2.0 ? "DELOAD 48H" : "READY"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {inol > 2.0
              ? "Beban SSP melampaui ambang batas harian"
              : "Pemulihan neuromuskular dalam batas aman"}
          </p>
        </div>
      </div>
    </section>
  );
}
