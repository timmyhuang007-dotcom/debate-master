import Link from "next/link";
import { AppSidebar } from "@/components/AppSidebar";
import { DashboardTopNav } from "@/components/DashboardTopNav";
import { Icon } from "@/components/Icon";
import { getDashboardSnapshot } from "@/lib/data";

export default async function DashboardPage() {
  const s = await getDashboardSnapshot();

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <DashboardTopNav />
      <AppSidebar active="dashboard" />
      <main className="min-h-screen px-4 pb-12 pt-20 md:ml-64 md:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-xl bg-surface-container-low p-8 md:col-span-8 md:flex-row">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/5" />
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-sm"
                  src={s.profileAvatarUrl}
                />
                <div className="absolute bottom-0 right-0 rounded-full bg-secondary-container px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {s.membershipLabel}
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="mb-2 font-headline text-4xl font-bold tracking-tight text-primary">
                  Welcome back, {s.displayName}.
                </h1>
                <p className="mb-6 max-w-md font-body text-on-surface-variant">{s.tagline}</p>
                <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                  <div className="rounded-lg border border-outline-variant/10 bg-white px-4 py-2 shadow-sm">
                    <span className="block text-xs font-bold uppercase text-outline">Win Streak</span>
                    <span className="font-headline text-2xl font-black text-secondary">{s.winStreak} Games</span>
                  </div>
                  <div className="rounded-lg border border-outline-variant/10 bg-white px-4 py-2 shadow-sm">
                    <span className="block text-xs font-bold uppercase text-outline">Elo Rating</span>
                    <span className="font-headline text-2xl font-black text-on-tertiary-container">
                      {s.elo.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="group relative flex flex-col justify-between rounded-xl bg-primary-container p-8 text-white md:col-span-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent opacity-10" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="mb-1 font-headline text-xl font-bold">Skill Radar</h3>
                  <p className="mb-4 text-xs text-on-primary-container">Competency distribution</p>
                </div>
                <span className="material-symbols-outlined text-secondary">analytics</span>
              </div>
              <div className="relative mb-4 flex h-32 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div className="absolute inset-4 rounded-full border border-white/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="skill-radar h-24 w-24 rotate-12 bg-secondary/40" />
                </div>
                <div className="absolute top-0 text-[10px] font-bold">Logic</div>
                <div className="absolute bottom-0 text-[10px] font-bold">Rhetoric</div>
                <div className="absolute left-0 -translate-x-2 text-[10px] font-bold">Evidence</div>
                <div className="absolute right-0 translate-x-2 text-[10px] font-bold">Ethics</div>
              </div>
              <button
                type="button"
                className="w-full rounded-xl bg-secondary py-3 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95"
              >
                View Full Analysis
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-3">
            <div className="space-y-6 md:col-span-2 lg:col-span-1">
              <div className="rounded-xl border border-outline-variant/20 bg-white p-6">
                <h4 className="mb-4 flex items-center gap-2 font-headline text-lg font-bold">
                  <span className="material-symbols-outlined text-secondary">notifications_active</span>
                  Recent Activity
                </h4>
                <div className="space-y-4">
                  {s.activity.map((a) => (
                    <div key={a.id} className="flex gap-3 text-sm">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container">
                        <span className="material-symbols-outlined text-xs">{a.icon}</span>
                      </div>
                      <div>
                        <span>{a.body}</span>
                        <div className="text-xs text-outline">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/onboarding"
                className="group block rounded-xl border border-outline-variant/20 bg-white p-6 transition-colors hover:border-secondary"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary-fixed">
                    <span className="material-symbols-outlined text-tertiary">quiz</span>
                  </div>
                  <h4 className="font-headline text-lg font-bold">Start Onboarding Quiz</h4>
                </div>
                <p className="mb-4 text-sm text-on-surface-variant">
                  Refine your debate style and identify your philosophical anchors.
                </p>
                <div className="flex items-center text-sm font-bold text-secondary">
                  Go to Quiz <Icon name="arrow_forward" className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>

            <div className="rounded-xl bg-surface-container p-8 md:col-span-2 lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-headline text-2xl font-bold">Historical Debates</h3>
                <span className="text-sm font-bold text-on-tertiary-container hover:underline">View All</span>
              </div>
              <div className="space-y-4">
                {s.debates.map((d) => (
                  <div
                    key={d.id}
                    className="group flex items-center justify-between rounded-lg bg-surface-container-lowest p-5"
                  >
                    <div className="flex gap-4">
                      <div
                        className={`h-12 w-1 rounded-full ${d.outcome === "VICTORY" ? "bg-tertiary" : "bg-secondary"}`}
                      />
                      <div>
                        <h5 className="font-bold text-on-surface">{d.title}</h5>
                        <p className="text-xs text-outline">
                          Vs. {d.opponent} • {d.when}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div
                          className={`text-xs font-bold uppercase ${d.outcome === "VICTORY" ? "text-tertiary" : "text-secondary"}`}
                        >
                          {d.outcome === "VICTORY" ? "Victory" : "Defeat"}
                        </div>
                        <div className="font-headline text-lg font-black text-primary">
                          {d.eloDelta > 0 ? "+" : ""}
                          {d.eloDelta} Elo
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-outline transition-colors group-hover:text-primary">
                        chevron_right
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 lg:col-span-3">
              <div className="rounded-xl border border-outline-variant/10 bg-white p-8 shadow-sm">
                <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <h3 className="font-headline text-2xl font-bold">Intellectual Circle</h3>
                    <p className="text-sm text-on-surface-variant">
                      Follow peers to challenge them or observe their debates.
                    </p>
                  </div>
                  <div className="flex w-full gap-2 md:w-auto">
                    <input
                      className="flex-1 rounded-lg border-none bg-surface-container px-4 py-2 text-sm focus:ring-1 focus:ring-primary md:w-64"
                      placeholder="Add username..."
                      readOnly
                    />
                    <button type="button" className="rounded-lg bg-primary px-6 py-2 text-sm font-bold text-white">
                      Add Follower
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {s.circle.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-col rounded-xl border border-outline-variant/10 bg-surface-container-low p-4 transition-colors hover:border-secondary"
                    >
                      <div className={`mb-4 flex items-center gap-3 ${p.status === "away" ? "opacity-70" : ""}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt=""
                          className="h-12 w-12 rounded-full ring-2 ring-surface-container-high"
                          src={p.avatarUrl}
                        />
                        <div>
                          <div className="text-sm font-bold">{p.handle}</div>
                          {p.status === "online" ? (
                            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-tertiary-container">
                              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Online
                            </div>
                          ) : (
                            <div className="text-[10px] font-bold uppercase tracking-wider text-outline">Away</div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={p.status === "away"}
                          className={`flex-1 rounded-lg py-2 text-[10px] font-bold uppercase tracking-widest ${
                            p.status === "away"
                              ? "cursor-not-allowed bg-slate-200 text-slate-500"
                              : "bg-secondary text-white hover:opacity-90"
                          }`}
                        >
                          Invite
                        </button>
                        <button
                          type="button"
                          className="rounded-lg border border-outline-variant p-2 hover:bg-white"
                          aria-label="View"
                        >
                          <span className="material-symbols-outlined text-sm">visibility</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="mt-12 flex w-full flex-col items-center justify-between gap-6 bg-black px-8 py-12 text-white dark:bg-slate-950 dark:text-slate-200 md:flex-row">
        <div className="font-headline text-xl font-bold text-[#944a00]">Debate Masters</div>
        <div className="flex flex-wrap justify-center gap-8 font-body text-xs uppercase tracking-wide">
          {["Privacy Policy", "Terms of Service", "Ethical Conduct", "Community Guidelines"].map((l) => (
            <a key={l} className="text-slate-400 transition-colors hover:text-[#289291]" href="#">
              {l}
            </a>
          ))}
        </div>
        <div className="font-body text-[10px] uppercase tracking-widest text-slate-500">
          © {new Date().getFullYear()} Debate Masters. The Modern Lyceum.
        </div>
      </footer>
    </div>
  );
}
