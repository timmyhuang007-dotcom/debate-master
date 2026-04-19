/**
 * Data access facade — uses Supabase when configured; set USE_MOCK_DATA=true for offline UI work.
 */
export type {
  DashboardSnapshot,
  HistoricalDebate,
  ActivityItem,
  CirclePeer,
  ArenaSnapshot,
  ArenaArgument,
  ArenaArgumentSide,
  TournamentCard,
  TournamentsSnapshot,
} from "./types";

import { createClient } from "@/lib/supabase/server";
import type { ArenaSnapshot, DashboardSnapshot, TournamentsSnapshot } from "./types";
import { mockGetDashboardSnapshot, mockGetTournamentsSnapshot } from "./mock";
import { fetchDashboardSnapshotForUser, fetchTournamentsSnapshot } from "./supabase";

function isMockDataEnabled(): boolean {
  return process.env.USE_MOCK_DATA === "true";
}

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  if (isMockDataEnabled()) {
    return mockGetDashboardSnapshot();
  }
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error("Not authenticated");
  }
  return fetchDashboardSnapshotForUser(supabase, user.id);
}

export async function getTournamentsSnapshot(): Promise<TournamentsSnapshot> {
  if (isMockDataEnabled()) {
    return mockGetTournamentsSnapshot();
  }
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error("Not authenticated");
  }
  return fetchTournamentsSnapshot(supabase);
}

const DEFAULT_ARENA_RESOLUTION =
  "Universal Basic Income is the only viable solution to total automation of the workforce.";

/**
 * Arena UI is not yet backed by Supabase (no realtime session). Values are static placeholders until
 * debate_sessions + Realtime are implemented (plan item 10b).
 *
 * @param resolutionOverride — e.g. from `/arena?resolution=…` when set in the lobby.
 */
const DEFAULT_ARENA_ARGUMENTS: ArenaSnapshot["arguments"] = [
  {
    id: "a1",
    side: "pro",
    body: "Automation is already displacing workers at scale. UBI is the floor that keeps families stable while the economy transitions—we cannot let structural unemployment become mass desperation.",
  },
  {
    id: "a2",
    side: "con",
    body: "A blanket UBI risks inflation and erodes the incentive link between work and reward. Targeted transfers and retraining funds address displacement without the same macroeconomic hazards.",
  },
];

export async function getArenaSnapshot(resolutionOverride?: string | null): Promise<ArenaSnapshot> {
  const trimmed = resolutionOverride?.trim();
  const useCustomTopic = Boolean(trimmed);
  return {
    resolution: trimmed || DEFAULT_ARENA_RESOLUTION,
    crossFireRemaining: "04:22",
    phase: "Cross Fire",
    phaseProgressPct: 65,
    elapsedLabel: "2:45 / 5:00 Mins Elapsed",
    arguments: useCustomTopic ? [] : DEFAULT_ARENA_ARGUMENTS,
  };
}
