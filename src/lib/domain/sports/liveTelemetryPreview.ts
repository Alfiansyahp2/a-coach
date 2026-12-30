export interface LivePreviewMetric {
  label: string;
  value: string;
  tone?: "default" | "volt" | "cyan" | "amber" | "red";
}

export interface LiveFormulaPreviewResult {
  clusterLabel: string;
  statusText: string;
  statusTone: "volt" | "cyan" | "amber" | "red";
  metrics: LivePreviewMetric[];
}

export interface LivePreviewInput {
  sportType: string;
  durationMinutes?: number;
  setsCount?: number;
  repsPerSet?: number;
  weightKg?: number;
  roundsCount?: number;
  roundDurationMinutes?: number;
  isGiBjj?: boolean;
  strokeRateSpm?: number;
  averageLapTimeSeconds?: number;
  poolLengthMeters?: number;
  sprintCount?: number;
  highSpeedRunningMeters?: number;
  smashOrServeCount?: number;
  arrowCount?: number;
  drawWeightLbs?: number;
  holdDurationSeconds?: number;
  roundsOrRepsCompleted?: number;
  hangboardTutSeconds?: number;
}

/**
 * Computes deterministic real-time sports science preview metrics
 * as the athlete types raw telemetry values in the activity modal.
 */
export function computeLiveFormulaPreview(
  input: LivePreviewInput
): LiveFormulaPreviewResult | null {
  const norm = (input.sportType || "").toUpperCase();
  const duration = Math.max(0, input.durationMinutes || 0);

  // 1. Strength & Power (Tonase, Brzycki 1RM, Sheiko INOL)
  const sets = input.setsCount || 0;
  const reps = input.repsPerSet || 0;
  const weight = input.weightKg || 0;
  if (sets > 0 && reps > 0 && weight > 0) {
    const totalReps = sets * reps;
    const tonnage = Math.round(totalReps * weight);
    const est1RM =
      reps === 1
        ? weight
        : reps < 37
        ? weight / (1.0278 - 0.0278 * reps)
        : weight * (1 + reps / 30);
    const pct1RM = est1RM > 0 ? Math.min(99, (weight / est1RM) * 100) : 70;
    const inol = totalReps / Math.max(1, 100 - pct1RM);

    let statusText = "Volume Optimal";
    let statusTone: "volt" | "amber" | "red" = "volt";
    if (inol < 0.4) {
      statusText = "Underload / Teknik";
      statusTone = "volt";
    } else if (inol > 2.0) {
      statusText = "Overload Danger (>2.0)";
      statusTone = "red";
    } else if (inol > 1.2) {
      statusText = "Intensitas Tinggi";
      statusTone = "amber";
    }

    return {
      clusterLabel: "Kekuatan & Daya",
      statusText,
      statusTone,
      metrics: [
        { label: "Tonase", value: `${tonnage.toLocaleString("id-ID")} kg`, tone: "volt" },
        { label: "Est. 1RM", value: `${est1RM.toFixed(1)} kg`, tone: "cyan" },
        { label: "Sheiko INOL", value: inol.toFixed(2), tone: statusTone },
      ],
    };
  }

  // 2. Combat & Martial Arts
  const rounds = input.roundsCount || 0;
  const roundMin = input.roundDurationMinutes || 0;
  if (rounds > 0 && roundMin > 0) {
    const activeMin = rounds * roundMin;
    const giMultiplier = input.isGiBjj ? 1.25 : 1.0;
    const strainAu = Math.round(activeMin * 10 * giMultiplier);
    const isHighConcussionRisk =
      (norm.includes("BOXING") || norm.includes("MMA") || norm.includes("MUAY")) &&
      rounds >= 5;

    return {
      clusterLabel: "Bela Diri & Kontak",
      statusText: isHighConcussionRisk ? "Aktifkan Cek SCAT6" : input.isGiBjj ? "Grip Gi 1.25x" : "Kondisi Optimal",
      statusTone: isHighConcussionRisk ? "amber" : "volt",
      metrics: [
        { label: "Waktu Aktif", value: `${activeMin} mnt`, tone: "cyan" },
        { label: "Strain Est.", value: `${strainAu} AU`, tone: "volt" },
        { label: "Protokol", value: isHighConcussionRisk ? "SCAT6 Alert" : "Aman", tone: isHighConcussionRisk ? "amber" : "volt" },
      ],
    };
  }

  // 3. Aquatic (SWOLF & Pace/100m)
  const spm = input.strokeRateSpm || 0;
  const lapSec = input.averageLapTimeSeconds || 0;
  const poolLen = input.poolLengthMeters || 25;
  if (spm > 0 && lapSec > 0) {
    const swolf = spm + lapSec;
    const pace100 = Math.round(lapSec * (100 / poolLen));
    const mins = Math.floor(pace100 / 60);
    const secs = String(pace100 % 60).padStart(2, "0");

    return {
      clusterLabel: "Akuatik",
      statusText: swolf <= 45 ? "Hidrodinamika Efisien" : "Fokus Efisiensi Kayuhan",
      statusTone: swolf <= 45 ? "volt" : "cyan",
      metrics: [
        { label: "SWOLF", value: `${swolf}`, tone: "cyan" },
        { label: "Pace /100m", value: `${mins}:${secs}`, tone: "volt" },
      ],
    };
  }

  // 4. Team Field & Court (Catapult PlayerLoad & HSR)
  const sprints = input.sprintCount || 0;
  const hsr = input.highSpeedRunningMeters || 0;
  if (sprints > 0 || hsr > 0) {
    const effDur = duration > 0 ? duration : 60;
    const playerLoad = Math.round(effDur * 8.5 + sprints * 4.2 + hsr * 0.15);
    const hsrRatio = effDur > 0 ? (hsr / effDur).toFixed(1) : "0";
    const hamstringWarn = hsr > 800 || sprints > 25;

    return {
      clusterLabel: "Beregu & Lapangan",
      statusText: hamstringWarn ? "Pantau Beban Hamstring" : "PlayerLoad Terkendali",
      statusTone: hamstringWarn ? "amber" : "volt",
      metrics: [
        { label: "PlayerLoad", value: `${playerLoad} AU`, tone: "amber" },
        { label: "HSR Density", value: `${hsrRatio} m/mnt`, tone: "cyan" },
      ],
    };
  }

  // 5. Racquet & Precision
  const shots = input.smashOrServeCount || input.arrowCount || 0;
  const drawLbs = input.drawWeightLbs || 0;
  if (shots > 0 || drawLbs > 0) {
    if (drawLbs > 0 && shots > 0) {
      const drawVolKg = Math.round(shots * drawLbs * 0.453592);
      const tutSec = shots * (input.holdDurationSeconds || 4);
      return {
        clusterLabel: "Presisi & Panahan",
        statusText: "Draw Volume Terukur",
        statusTone: "cyan",
        metrics: [
          { label: "Draw Volume", value: `${drawVolKg.toLocaleString("id-ID")} kg`, tone: "volt" },
          { label: "Hold TUT", value: `${tutSec} dtk`, tone: "cyan" },
        ],
      };
    }
    const rotatorLoad = Math.round(shots * 2.4);
    return {
      clusterLabel: "Raket & Presisi",
      statusText: shots > 100 ? "Rotator Cuff Guard" : "Beban Bahu Normal",
      statusTone: shots > 100 ? "amber" : "volt",
      metrics: [
        { label: "Rotator Load", value: `${rotatorLoad} AU`, tone: "cyan" },
        { label: "Aksi", value: `${shots} pukulan`, tone: "volt" },
      ],
    };
  }

  // 6. Functional & Extreme
  const wodReps = input.roundsOrRepsCompleted || 0;
  const tutClimb = input.hangboardTutSeconds || 0;
  if (wodReps > 0 || tutClimb > 0) {
    const effDur = duration > 0 ? duration : 20;
    const density = wodReps > 0 ? (wodReps / effDur).toFixed(2) : "0";
    const pulleyStrain = Math.round(tutClimb * 1.45);
    return {
      clusterLabel: "Fungsional & Ekstrem",
      statusText: pulleyStrain > 180 ? "Peringatan Katrol A2/A4" : "Densitas Metcon Siap",
      statusTone: pulleyStrain > 180 ? "amber" : "volt",
      metrics: [
        ...(wodReps > 0 ? [{ label: "Densitas", value: `${density} /mnt`, tone: "volt" as const }] : []),
        ...(tutClimb > 0 ? [{ label: "Pulley Strain", value: `${pulleyStrain} AU`, tone: "amber" as const }] : []),
      ],
    };
  }

  return null;
}
