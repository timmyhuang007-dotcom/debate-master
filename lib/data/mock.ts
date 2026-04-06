import type { DashboardSnapshot, TournamentsSnapshot } from "./types";

export async function mockGetTournamentsSnapshot(): Promise<TournamentsSnapshot> {
  return {
    tournaments: [
      {
        id: "winter",
        title: "The Grand Winter Open",
        dates: "Jan 12 - Jan 15, 2026",
        description:
          "A traditional Parliamentary style tournament focused on international relations and climate policy.",
        seats: "128 SEATS REMAINING",
        cta: "REGISTER",
        icon: "ac_unit",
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
      },
    ],
  };
}

export async function mockGetDashboardSnapshot(): Promise<DashboardSnapshot> {
  return {
    displayName: "Architect",
    tagline:
      'Your intellectual standing has increased by 12% this week. Your recent rebuttal on "Economic Liberalism" was cited 4 times.',
    membershipLabel: "Silver",
    winStreak: 7,
    elo: 1842,
    profileAvatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOqgh2Xdgy2e2inQqnzacVBUB0Y2uSPVrbIer-2U9JD4nq5NQQ-6wcOlmOAoGPoC8X-0-Oi49-5yjOPjBhiaOXFW4C9l0qSEWxmMGoyrjrbmLu0l3w2jBUXFaIA-vEhtyYyGeNzybNNy3k_6SYIu6GXNwKLt3dVbVj9skfusvZ4rdRTxCV53DLQgiWyHMB6ivjq3xz99GjbI6MAcmsiUoBsJAGX2xwo0C0PdA_4otpB2PB6Fe1KBCmQMpXHASkd_mG3kc6pq6hACo",
    activity: [
      { id: "1", icon: "comment", body: "@LogicWhiz commented on your rebuttal.", time: "2h ago" },
      { id: "2", icon: "trending_up", body: "Ranked up to Top 5% in Philosophy.", time: "5h ago" },
      { id: "3", icon: "mail", body: "New debate invitation from @TheStoic.", time: "1d ago" },
    ],
    debates: [
      {
        id: "1",
        title: "The Ethics of AI Sentience",
        opponent: "@LogicWhiz",
        when: "2 days ago",
        outcome: "VICTORY",
        eloDelta: 24,
      },
      {
        id: "2",
        title: "Universal Basic Income Efficacy",
        opponent: "@EconExpert",
        when: "1 week ago",
        outcome: "DEFEAT",
        eloDelta: -12,
      },
      {
        id: "3",
        title: "Space Colonization vs Earth Repair",
        opponent: "@GreenGiant",
        when: "2 weeks ago",
        outcome: "VICTORY",
        eloDelta: 18,
      },
    ],
    circle: [
      {
        id: "1",
        handle: "@SocratesReal",
        avatarUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuABTOdAEfwr0-PSCEfTr3WwPJ0V12X8xPCuIiG9Y69RZGE-SLC_pTDgiIeTBUsnra0sjZm_01jC7wyc5VIQVkBQaXpIsvaxhs4aEYbi5fy4p8SvGyDMK_XVhaOgr4WGsrKF35f6K9MYFRCdPO9VcG0YmCkE9PLUBBsSZTzCLXiGiEonBK4XRa9nHrRh4jFN66HuZkN_ezVOMo6fUq7D8sdMrkNlma1wNgcUOYguYHTTTZ1QJcRvfWVRPbljYjnE3yrOvDTd__Gk9pU",
        status: "online",
      },
      {
        id: "2",
        handle: "@KantLogic",
        avatarUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCiNfhosy136rwOkTs-vb0Bf4ehyTTwegK2sSaMzQGsqUD_512I0cMqj62tfo3iD81hKunVLJZlDQxf8qp1LacqlHFeYcN85TYalwF0p_XNFUpcCLFqt1bQsAuYnO7P8ut1J9aSW-M-YnTgZP_V6o4BA5i64wqwJtpFWX5_HEAIgkh_mn99UsaoaCx6J5PsciXEC-HRm2ALY_rxlyfE6UGQ7JzpQTuiiMWUrAXTLSePSIO1zVLm1SiSDF9f2SLjRJv2qzcy9Vlodp8",
        status: "away",
      },
      {
        id: "3",
        handle: "@TheStoic",
        avatarUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAFlmbHVHEy7f7dYwuqQe1tOs-HPJM9ugdrBUXg_aL54AMdDYY0zJ3AMG85OcEgvAjVBLkmCArBkHGqDfZpeimrdN9bc9T0aARkWAtcrsHd793-4R1IuJdmnTMIRjoazmkQlT2m-CCIX3Sv6_jhi1ddrzi66OQE7DS_K62ZlalWrAm0__YCebIhMPdNCrBCnjavG8B0m5aGvcNmgQKsGK8wTnIPEKZDkUIlnUpaGeddtgm-78b76JVANTaLAtyK6j-2BOmMVTUCBuA",
        status: "online",
      },
      {
        id: "4",
        handle: "@Nietzsche_W",
        avatarUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuC9J7FmjAplU_5tVzQmDxaKMp0_EL4L5B9XhUPRNx56pAP9z1lPktk16Dc2F01qnyQG1KQjUchzoTAaomKnq-CMVHlrz3Voo3iwIRcPNQe0__9ucKHwp_S_hhzG2kA3VxjAYTlT4NFBkseErA8u1rAuksWA9a0IMuOF16mJ_rny0UIpWyeb0D3-iLK2xuARZ7_FUsomGRxVfovcKcVzCILA8YgZqxE8SMqqttAOkB3DHi0CMKqKzpWyLeuOydgp-Y6jiecniMuIZCk",
        status: "online",
      },
    ],
  };
}
