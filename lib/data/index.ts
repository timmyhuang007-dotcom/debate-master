/**
 * Data access facade — swap implementations here when wiring Supabase
 * (`createClient` from `@supabase/supabase-js`, map rows to types in `./types`).
 */
export type {
  DashboardSnapshot,
  HistoricalDebate,
  ActivityItem,
  CirclePeer,
  ArenaSnapshot,
  TournamentCard,
  TournamentsSnapshot,
} from "./types";

import type { ArenaSnapshot, DashboardSnapshot, TournamentsSnapshot } from "./types";
import { mockGetDashboardSnapshot, mockGetTournamentsSnapshot } from "./mock";

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  return mockGetDashboardSnapshot();
}

export async function getTournamentsSnapshot(): Promise<TournamentsSnapshot> {
  return mockGetTournamentsSnapshot();
}

export async function getArenaSnapshot(): Promise<ArenaSnapshot> {
  return {
    resolution: "Universal Basic Income is the only viable solution to total automation of the workforce.",
    crossFireRemaining: "04:22",
    phase: "Cross Fire",
    phaseProgressPct: 65,
    elapsedLabel: "2:45 / 5:00 Mins Elapsed",
  };
}
