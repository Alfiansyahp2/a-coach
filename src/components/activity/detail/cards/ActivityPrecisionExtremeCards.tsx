import React from "react";
import { Activity } from "@/types";
import { SportCluster } from "@/types/sportTelemetry";
import { Flame, ShieldAlert, Target, Zap } from "lucide-react";

interface ActivityPrecisionExtremeCardsProps {
  activity: Activity;
  cluster: SportCluster;
  telemetryData?: Record<string, any>;
}

export function ActivityPrecisionExtremeCards({
  activity,
  cluster,
  telemetryData = {},
}: ActivityPrecisionExtremeCardsProps) {
  const durationMin = Math.round((activity.moving_time_seconds || 0) / 60) || 20;

  if (cluster === "RACQUET_PRECISION") {
    const shots = Number(telemetryData.smashOrServeCount || telemetryData.arrowCount || 0);
    const drawLbs = Number(telemetryData.drawWeightLbs || 0);
    const isArchery = drawLbs > 0;
    const drawVolKg = isArchery ? Math.round(shots * drawLbs * 0.453592) : 0;
    const rotatorLoad = Math.round(shots * 2.4);

    return (
      <section className="space-y-4 font-mono">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
          <Target className="w-4 h-4 text-purple-400" />
          <span>Racquet &amp; Precision Telemetry</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
            <span className="text-xs uppercase font-semibold text-[var(--color-text-secondary)]">
              {isArchery ? "Total Anak Panah" : "Smash / Servis"}
            </span>
            <div className="text-3xl font-bold font-tabular text-purple-400">{shots}×</div>
            <p className="text-[11px] text-[var(--color-text-muted)]">Durasi sesi: {durationMin} mnt</p>
          </div>
          <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
            <span className="text-xs uppercase font-semibold text-[var(--color-text-secondary)]">
              {isArchery ? "Draw Volume" : "Rotator Cuff Load"}
            </span>
            <div className="text-3xl font-bold font-tabular text-[var(--color-cycling)]">
              {isArchery ? `${drawVolKg.toLocaleString("id-ID")} kg` : `${rotatorLoad} AU`}
            </div>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              {isArchery ? `Draw Weight ${drawLbs} lbs` : "Beban akselerasi bahu & pergelangan"}
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
            <span className="text-xs uppercase font-semibold text-[var(--color-text-secondary)]">
              Presisi &amp; Tendon Guard
            </span>
            <div className="text-2xl font-bold font-tabular text-[var(--color-running)]">
              {shots > 120 ? "MONITOR BAHU" : "TERKENDALI"}
            </div>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              {shots > 120 ? "Lakukan peregangan rotator cuff pasca-sesi" : "Beban jaringan ikat dalam batas aman"}
            </p>
          </div>
        </div>
      </section>
    );
  }

  // FUNCTIONAL_EXTREME
  const reps = Number(telemetryData.roundsOrRepsCompleted || 0);
  const tutSec = Number(telemetryData.hangboardTutSeconds || 0);
  const density = durationMin > 0 && reps > 0 ? (reps / durationMin).toFixed(2) : "—";
  const pulleyStrain = Math.round(tutSec * 1.45);

  return (
    <section className="space-y-4 font-mono">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
        <Flame className="w-4 h-4 text-rose-400" />
        <span>Functional &amp; Extreme Telemetry (Metcon &amp; Pulley Guard)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Metcon / WOD</span>
            <Zap className="w-4 h-4 text-[var(--color-running)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-running)]">
            {reps > 0 ? `${reps} Reps/Rnd` : `${durationMin} mnt`}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Densitas kerja: {density} /mnt
          </p>
        </div>
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">Pulley / Grade</span>
            <Flame className="w-4 h-4 text-[var(--color-alert-amber)]" />
          </div>
          <div className="text-3xl font-bold font-tabular text-[var(--color-alert-amber)]">
            {pulleyStrain > 0 ? `${pulleyStrain} AU` : telemetryData.climbingGrade || "—"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {tutSec > 0 ? `Hangboard TUT ${tutSec} dtk` : "Kapasitas daya ledak & grip"}
          </p>
        </div>
        <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border)] space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
            <span className="uppercase font-semibold">A2/A4 Pulley Guard</span>
            <ShieldAlert className="w-4 h-4 text-[var(--color-running)]" />
          </div>
          <div className="text-2xl font-bold font-tabular text-[var(--color-running)]">
            {pulleyStrain > 180 ? "REST 48H" : "SAFE"}
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            {pulleyStrain > 180 ? "Risiko regangan katrol jari meningkat" : "Beban tendon dalam batas aman"}
          </p>
        </div>
      </div>
    </section>
  );
}
