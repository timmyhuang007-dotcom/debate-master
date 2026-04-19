/**
 * Dev-only seed: creates a test user (or reuses by email) and upserts profile + related rows + tournaments.
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in `.env.local`.
 *
 * Run: npm run db:seed
 */

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (e.g. in .env.local).");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SEED_EMAIL = "seed@debatemasters.local";
const SEED_PASSWORD = process.env.SEED_USER_PASSWORD ?? "SeedPassword123!";

async function main() {
  const { data: listData, error: listErr } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 200,
  });
  if (listErr) {
    throw listErr;
  }

  let userId;
  const existing = listData.users.find((u) => u.email === SEED_EMAIL);
  if (existing) {
    userId = existing.id;
    console.log("Using existing user:", SEED_EMAIL);
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email: SEED_EMAIL,
      password: SEED_PASSWORD,
      email_confirm: true,
    });
    if (error) {
      throw error;
    }
    userId = data.user.id;
    console.log("Created user:", SEED_EMAIL);
  }

  const { error: profileErr } = await supabase.from("profiles").upsert(
    {
      id: userId,
      display_name: "Architect",
      tagline:
        'Your intellectual standing has increased by 12% this week. Your recent rebuttal on "Economic Liberalism" was cited 4 times.',
      membership_label: "Silver",
      win_streak: 7,
      elo: 1842,
      profile_avatar_url:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAOqgh2Xdgy2e2inQqnzacVBUB0Y2uSPVrbIer-2U9JD4nq5NQQ-6wcOlmOAoGPoC8X-0-Oi49-5yjOPjBhiaOXFW4C9l0qSEWxmMGoyrjrbmLu0l3w2jBUXFaIA-vEhtyYyGeNzybNNy3k_6SYIu6GXNwKLt3dVbVj9skfusvZ4rdRTxCV53DLQgiWyHMB6ivjq3xz99GjbI6MAcmsiUoBsJAGX2xwo0C0PdA_4otpB2PB6Fe1KBCmQMpXHASkd_mG3kc6pq6hACo",
    },
    { onConflict: "id" },
  );
  if (profileErr) {
    throw profileErr;
  }

  await supabase.from("activity_items").delete().eq("user_id", userId);
  await supabase.from("historical_debates").delete().eq("user_id", userId);
  await supabase.from("circle_peers").delete().eq("user_id", userId);

  const { error: actErr } = await supabase.from("activity_items").insert([
    {
      user_id: userId,
      icon: "comment",
      body: "@LogicWhiz commented on your rebuttal.",
      time_label: "2h ago",
      sort_order: 0,
    },
    {
      user_id: userId,
      icon: "trending_up",
      body: "Ranked up to Top 5% in Philosophy.",
      time_label: "5h ago",
      sort_order: 1,
    },
    {
      user_id: userId,
      icon: "mail",
      body: "New debate invitation from @TheStoic.",
      time_label: "1d ago",
      sort_order: 2,
    },
  ]);
  if (actErr) {
    throw actErr;
  }

  const { error: debErr } = await supabase.from("historical_debates").insert([
    {
      user_id: userId,
      title: "The Ethics of AI Sentience",
      opponent: "@LogicWhiz",
      when_label: "2 days ago",
      outcome: "VICTORY",
      elo_delta: 24,
      sort_order: 0,
    },
    {
      user_id: userId,
      title: "Universal Basic Income Efficacy",
      opponent: "@EconExpert",
      when_label: "1 week ago",
      outcome: "DEFEAT",
      elo_delta: -12,
      sort_order: 1,
    },
    {
      user_id: userId,
      title: "Space Colonization vs Earth Repair",
      opponent: "@GreenGiant",
      when_label: "2 weeks ago",
      outcome: "VICTORY",
      elo_delta: 18,
      sort_order: 2,
    },
  ]);
  if (debErr) {
    throw debErr;
  }

  const { error: peerErr } = await supabase.from("circle_peers").insert([
    {
      user_id: userId,
      handle: "@SocratesReal",
      avatar_url:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuABTOdAEfwr0-PSCEfTr3WwPJ0V12X8xPCuIiG9Y69RZGE-SLC_pTDgiIeTBUsnra0sjZm_01jC7wyc5VIQVkBQaXpIsvaxhs4aEYbi5fy4p8SvGyDMK_XVhaOgr4WGsrKF35f6K9MYFRCdPO9VcG0YmCkE9PLUBBsSZTzCLXiGiEonBK4XRa9nHrRh4jFN66HuZkN_ezVOMo6fUq7D8sdMrkNlma1wNgcUOYguYHTTTZ1QJcRvfWVRPbljYjnE3yrOvDTd__Gk9pU",
      status: "online",
      sort_order: 0,
    },
    {
      user_id: userId,
      handle: "@KantLogic",
      avatar_url:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCiNfhosy136rwOkTs-vb0Bf4ehyTTwegK2sSaMzQGsqUD_512I0cMqj62tfo3iD81hKunVLJZlDQxf8qp1LacqlHFeYcN85TYalwF0p_XNFUpcCLFqt1bQsAuYnO7P8ut1J9aSW-M-YnTgZP_V6o4BA5i64wqwJtpFWX5_HEAIgkh_mn99UsaoaCx6J5PsciXEC-HRm2ALY_rxlyfE6UGQ7JzpQTuiiMWUrAXTLSePSIO1zVLm1SiSDF9f2SLjRJv2qzcy9Vlodp8",
      status: "away",
      sort_order: 1,
    },
    {
      user_id: userId,
      handle: "@TheStoic",
      avatar_url:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAFlmbHVHEy7f7dYwuqQe1tOs-HPJM9ugdrBUXg_aL54AMdDYY0zJ3AMG85OcEgvAjVBLkmCArBkHGqDfZpeimrdN9bc9T0aARkWAtcrsHd793-4R1IuJdmnTMIRjoazmkQlT2m-CCIX3Sv6_jhi1ddrzi66OQE7DS_K62ZlalWrAm0__YCebIhMPdNCrBCnjavG8B0m5aGvcNmgQKsGK8wTnIPEKZDkUIlnUpaGeddtgm-78b76JVANTaLAtyK6j-2BOmMVTUCBuA",
      status: "online",
      sort_order: 2,
    },
    {
      user_id: userId,
      handle: "@Nietzsche_W",
      avatar_url:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC9J7FmjAplU_5tVzQmDxaKMp0_EL4L5B9XhUPRNx56pAP9z1lPktk16Dc2F01qnyQG1KQjUchzoTAaomKnq-CMVHlrz3Voo3iwIRcPNQe0__9ucKHwp_S_hhzG2kA3VxjAYTlT4NFBkseErA8u1rAuksWA9a0IMuOF16mJ_rny0UIpWyeb0D3-iLK2xuARZ7_FUsomGRxVfovcKcVzCILA8YgZqxE8SMqqttAOkB3DHi0CMKqKzpWyLeuOydgp-Y6jiecniMuIZCk",
      status: "online",
      sort_order: 3,
    },
  ]);
  if (peerErr) {
    throw peerErr;
  }

  const tournaments = [
    {
      id: "winter",
      title: "The Grand Winter Open",
      dates: "Jan 12 - Jan 15, 2026",
      description:
        "A traditional Parliamentary style tournament focused on international relations and climate policy.",
      seats: "128 SEATS REMAINING",
      cta: "REGISTER",
      icon: "ac_unit",
      sort_order: 0,
    },
    {
      id: "ai",
      title: "AI Ethics Pro-Series",
      dates: "Feb 02, 2026",
      description:
        "A fast-paced, 1v1 technical debate focused on the philosophical implications of artificial intelligence.",
      seats: "INVITE ONLY",
      cta: "DETAILS",
      icon: "psychology",
      sort_order: 1,
    },
    {
      id: "novice",
      title: "Novice Rhetoric Cup",
      dates: "Feb 14 - Feb 16, 2026",
      description:
        "A welcoming space for new debaters to hone their skills and receive mentorship from Master-ranked members.",
      seats: "OPEN ENROLLMENT",
      cta: "SIGN UP",
      icon: "menu_book",
      sort_order: 2,
    },
  ];

  for (const t of tournaments) {
    const { error: tErr } = await supabase.from("tournaments").upsert(t, { onConflict: "id" });
    if (tErr) {
      throw tErr;
    }
  }

  console.log("Seed complete. Sign in with:", SEED_EMAIL, "/", SEED_PASSWORD);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
