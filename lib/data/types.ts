/** Domain types — mock today; map from Supabase rows later. */

export type DebateOutcome = "VICTORY" | "DEFEAT";

export type ActivityItem = {
  id: string;
  icon: string;
  /** Plain text for mock; replace with structured content from API later. */
  body: string;
  time: string;
};

export type CirclePeer = {
  id: string;
  handle: string;
  avatarUrl: string;
  status: "online" | "away";
};

export type HistoricalDebate = {
  id: string;
  title: string;
  opponent: string;
  when: string;
  outcome: DebateOutcome;
  eloDelta: number;
};

export type DashboardSnapshot = {
  displayName: string;
  tagline: string;
  membershipLabel: string;
  winStreak: number;
  elo: number;
  profileAvatarUrl: string;
  activity: ActivityItem[];
  debates: HistoricalDebate[];
  circle: CirclePeer[];
};

export type ArenaArgumentSide = "pro" | "con";

export type ArenaArgument = {
  id: string;
  side: ArenaArgumentSide;
  body: string;
};

export type ArenaSnapshot = {
  resolution: string;
  crossFireRemaining: string;
  phase: string;
  phaseProgressPct: number;
  elapsedLabel: string;
  /** Opening exchange; new turns appended on the client until debate_sessions exists. */
  arguments: ArenaArgument[];
};

export type TournamentCard = {
  id: string;
  title: string;
  dates: string;
  description: string;
  seats: string;
  cta: string;
  icon: string;
};

export type TournamentsSnapshot = {
  tournaments: TournamentCard[];
};
