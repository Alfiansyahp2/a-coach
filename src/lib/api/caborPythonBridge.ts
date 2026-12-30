/**
 * HTTP bridge connecting Next.js Multi-Sport API to Python FastAPI 33-Cabor
 * Sports Science Engine (/calculate/coach/cabor-telemetry & /hybrid-arbitration).
 */

const PYTHON_ENGINE_URL =
  process.env.PYTHON_ENGINE_URL || "http://127.0.0.1:8000";

export interface PythonCaborTelemetryResponse {
  source: "python_engine";
  sport_code: string;
  metrics: Record<string, any>;
}

export interface PythonHybridArbitrationSession {
  session_id?: string;
  sport_code: string;
  start_time_iso?: string;
  duration_minutes: number;
  intensity_rpe: number;
  explosiveness_rpe?: number;
}

export interface PythonHybridArbitrationResponse {
  source: "python_engine";
  arbitration: Record<string, any>;
}

/**
 * Dispatches 33-cabor telemetry to Python FastAPI `/calculate/coach/cabor-telemetry`.
 * Returns null if the Python engine is offline so callers can fall back to TS domain logic.
 */
export async function computeCaborTelemetryViaPython(
  sportCode: string,
  durationMinutes: number,
  sessionRpe: number,
  sportSpecificMetrics: Record<string, any> = {}
): Promise<PythonCaborTelemetryResponse | null> {
  try {
    const sets = Number(sportSpecificMetrics.setsCount || 0);
    const reps = Number(sportSpecificMetrics.repsPerSet || 0);
    const weight = Number(sportSpecificMetrics.weightKg || 0);

    const payload: Record<string, any> = {
      duration_minutes: durationMinutes,
      session_rpe: sessionRpe,
      ...sportSpecificMetrics,
    };

    // Map Strength sets/reps/weight into Python strength_engine expected `sets` list if present
    if (sets > 0 && reps > 0 && weight > 0 && !Array.isArray(payload.sets)) {
      payload.sets = Array.from({ length: sets }, () => ({
        exercise_name: sportSpecificMetrics.exerciseName || "Primary Lift",
        weight_kg: weight,
        reps,
        rpe: sessionRpe,
      }));
    }

    const res = await fetch(`${PYTHON_ENGINE_URL}/calculate/coach/cabor-telemetry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sport_code: sportCode,
        payload,
      }),
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      return {
        source: "python_engine",
        sport_code: sportCode,
        metrics: data,
      };
    }
  } catch (err: any) {
    console.warn(
      `[PythonEngine/CaborTelemetry] Offline or unreachable (${err.message}). Using TypeScript domain fallback.`
    );
  }

  return null;
}

/**
 * Evaluates AMPK vs mTORC1 molecular interference, CNS drain, and joint collisions
 * via Python FastAPI `/calculate/coach/hybrid-arbitration`.
 */
export async function computeHybridArbitrationViaPython(
  sessionsToday: PythonHybridArbitrationSession[],
  knownInjuryJoints: string[] = []
): Promise<PythonHybridArbitrationResponse | null> {
  try {
    const res = await fetch(`${PYTHON_ENGINE_URL}/calculate/coach/hybrid-arbitration`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessions_today: sessionsToday,
        known_injury_joints: knownInjuryJoints,
      }),
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      return {
        source: "python_engine",
        arbitration: data,
      };
    }
  } catch (err: any) {
    console.warn(
      `[PythonEngine/HybridArbitration] Offline or unreachable (${err.message}). Using TypeScript arbiter fallback.`
    );
  }

  return null;
}
