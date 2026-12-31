import React from "react";
import { Activity, User } from "@/types";
import { SportCluster } from "@/types/sportTelemetry";
import { findSystemSport } from "@/lib/domain/sports/systemSportsRegistry";
import { ActivityStrengthCards } from "./cards/ActivityStrengthCards";
import { ActivityCombatCards } from "./cards/ActivityCombatCards";
import { ActivityTeamCards } from "./cards/ActivityTeamCards";
import { ActivityPrecisionExtremeCards } from "./cards/ActivityPrecisionExtremeCards";

export function resolveSportCluster(sportType: string): SportCluster {
  const matched = findSystemSport(sportType);
  if (matched) return matched.cluster;

  const norm = (sportType || "").toUpperCase();
  if (
    norm.includes("WEIGHT") ||
    norm.includes("POWERLIFT") ||
    norm.includes("STRENGTH") ||
    norm.includes("GYM") ||
    norm.includes("CALISTHENIC") ||
    norm.includes("STRONGMAN") ||
    norm.includes("BODYBUILDING")
  ) {
    return "STRENGTH_POWER";
  }
  if (
    norm.includes("BOX") ||
    norm.includes("MMA") ||
    norm.includes("BJJ") ||
    norm.includes("SILAT") ||
    norm.includes("JUDO") ||
    norm.includes("MUAY") ||
    norm.includes("WRESTL")
  ) {
    return "COMBAT_MARTIAL_ARTS";
  }
  if (
    norm.includes("FOOTBALL") ||
    norm.includes("SOCCER") ||
    norm.includes("BASKET") ||
    norm.includes("VOLLEY") ||
    norm.includes("FUTSAL") ||
    norm.includes("RUGBY") ||
    norm.includes("HOCKEY")
  ) {
    return "TEAM_FIELD_COURT";
  }
  if (
    norm.includes("BADMINTON") ||
    norm.includes("TENNIS") ||
    norm.includes("PING") ||
    norm.includes("ARCHERY") ||
    norm.includes("SHOOT") ||
    norm.includes("PADEL")
  ) {
    return "RACQUET_PRECISION";
  }
  if (
    norm.includes("CROSSFIT") ||
    norm.includes("HYROX") ||
    norm.includes("CLIMB") ||
    norm.includes("SURF") ||
    norm.includes("SKATE") ||
    norm.includes("GYMNASTIC")
  ) {
    return "FUNCTIONAL_EXTREME";
  }

  return "CYCLIC_ENDURANCE";
}

interface ActivitySportPolymorphicDeckProps {
  activity: Activity;
  user?: User | null;
  telemetryData?: Record<string, any>;
}

export function ActivitySportPolymorphicDeck({
  activity,
  user,
  telemetryData,
}: ActivitySportPolymorphicDeckProps) {
  const cluster = resolveSportCluster(activity.sport_type);

  if (cluster === "STRENGTH_POWER") {
    return (
      <ActivityStrengthCards
        activity={activity}
        user={user}
        telemetryData={telemetryData}
      />
    );
  }

  if (cluster === "COMBAT_MARTIAL_ARTS") {
    return (
      <ActivityCombatCards
        activity={activity}
        telemetryData={telemetryData}
      />
    );
  }

  if (cluster === "TEAM_FIELD_COURT") {
    return (
      <ActivityTeamCards
        activity={activity}
        telemetryData={telemetryData}
      />
    );
  }

  if (cluster === "RACQUET_PRECISION" || cluster === "FUNCTIONAL_EXTREME") {
    return (
      <ActivityPrecisionExtremeCards
        activity={activity}
        cluster={cluster}
        telemetryData={telemetryData}
      />
    );
  }

  return null;
}
