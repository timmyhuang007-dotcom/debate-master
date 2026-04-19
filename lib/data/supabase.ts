import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  ActivityItem,
  CirclePeer,
  DashboardSnapshot,
  HistoricalDebate,
  TournamentCard,
  TournamentsSnapshot,
} from "./types";

const DEFAULT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAOqgh2Xdgy2e2inQqnzacVBUB0Y2uSPVrbIer-2U9JD4nq5NQQ-6wcOlmOAoGPoC8X-0-Oi49-5yjOPjBhiaOXFW4C9l0qSEWxmMGoyrjrbmLu0l3w2jBUXFaIA-vEhtyYyGeNzybNNy3k_6SYIu6GXNwKLt3dVbVj9skfusvZ4rdRTxCV53DLQgiWyHMB6ivjq3xz99GjbI6MAcmsiUoBsJAGX2xwo0C0PdA_4otpB2PB6Fe1KBCmQMpXHASkd_mG3kc6pq6hACo";

type ProfileRow = {
  id: string;
  display_name: string;
  tagline: string;
  membership_label: string;
  win_streak: number;
  elo: number;
  profile_avatar_url: string | null;
};

type ActivityRow = {
  id: string;
  icon: string;
  body: string;
  time_label: string;
};

type DebateRow = {
  id: string;
  title: string;
  opponent: string;
  when_label: string;
  outcome: string;
  elo_delta: number;
};

type PeerRow = {
  id: string;
  handle: string;
  avatar_url: string;
  status: string;
};

type TournamentRow = {
  id: string;
  title: string;
  dates: string;
  description: string;
  seats: string;
  cta: string;
  icon: string;
};

function mapActivity(row: ActivityRow): ActivityItem {
  return {
    id: row.id,
    icon: row.icon,
    body: row.body,
    time: row.time_label,
  };
}

function mapDebate(row: DebateRow): HistoricalDebate {
  const outcome = row.outcome === "DEFEAT" ? "DEFEAT" : "VICTORY";
  return {
    id: row.id,
    title: row.title,
    opponent: row.opponent,
    when: row.when_label,
    outcome,
    eloDelta: row.elo_delta,
  };
}

function mapPeer(row: PeerRow): CirclePeer {
  const status = row.status === "away" ? "away" : "online";
  return {
    id: row.id,
    handle: row.handle,
    avatarUrl: row.avatar_url,
    status,
  };
}

function mapTournament(row: TournamentRow): TournamentCard {
  return {
    id: row.id,
    title: row.title,
    dates: row.dates,
    description: row.description,
    seats: row.seats,
    cta: row.cta,
    icon: row.icon,
  };
}

export async function fetchDashboardSnapshotForUser(
  supabase: SupabaseClient,
  userId: string,
): Promise<DashboardSnapshot> {
  const { data: profile, error: pErr } = await supabase
    .from("profiles")
    .select(
      "id, display_name, tagline, membership_label, win_streak, elo, profile_avatar_url",
    )
    .eq("id", userId)
    .single();

  if (pErr || !profile) {
    throw new Error(pErr?.message ?? "Profile not found");
  }

  const pr = profile as ProfileRow;

  const [activityRes, debatesRes, circleRes] = await Promise.all([
    supabase
      .from("activity_items")
      .select("id, icon, body, time_label")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("historical_debates")
      .select("id, title, opponent, when_label, outcome, elo_delta")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("circle_peers")
      .select("id, handle, avatar_url, status")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true }),
  ]);

  const activity = ((activityRes.data ?? []) as ActivityRow[]).map(mapActivity);
  const debates = ((debatesRes.data ?? []) as DebateRow[]).map(mapDebate);
  const circle = ((circleRes.data ?? []) as PeerRow[]).map(mapPeer);

  return {
    displayName: pr.display_name,
    tagline: pr.tagline,
    membershipLabel: pr.membership_label,
    winStreak: pr.win_streak,
    elo: pr.elo,
    profileAvatarUrl: pr.profile_avatar_url ?? DEFAULT_AVATAR,
    activity,
    debates,
    circle,
  };
}

export async function fetchTournamentsSnapshot(supabase: SupabaseClient): Promise<TournamentsSnapshot> {
  const { data, error } = await supabase
    .from("tournaments")
    .select("id, title, dates, description, seats, cta, icon")
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  const tournaments = ((data ?? []) as TournamentRow[]).map(mapTournament);
  return { tournaments };
}
