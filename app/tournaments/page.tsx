import { AppShell } from "@/components/AppShell";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Icon } from "@/components/Icon";
import { IMAGES } from "@/lib/images";
import { getTournamentsSnapshot } from "@/lib/data";

export default async function TournamentsPage() {
  const { tournaments } = await getTournamentsSnapshot();

  return (
    <AppShell>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center brightness-[0.3] saturate-[0.8]"
        style={{ backgroundImage: `url(${IMAGES.tournamentsBg})` }}
      />
      <DashboardSidebar />
      <main className="px-6 pb-12 pt-24 lg:ml-64">
        <div className="mx-auto max-w-6xl">
          <header className="relative mb-16">
            <h1 className="mb-4 -ml-1 font-headline text-5xl text-white md:text-7xl">
              Tournaments <span className="italic text-tertiary-fixed">Hub</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-300">
              Where the world&apos;s most sharp-witted minds clash in the digital arena. Join the
              prestigious Modern Lyceum competitions.
            </p>
          </header>

          <section className="mb-16">
            <div className="glass-panel group relative overflow-hidden rounded-xl border border-white/10 shadow-2xl">
              <div className="absolute right-0 top-0 z-10 hidden p-8 md:block">
                <div className="rounded-full bg-tertiary-fixed px-4 py-1 text-xs font-bold uppercase tracking-widest text-on-tertiary-fixed">
                  Premium Event
                </div>
              </div>
              <div className="flex flex-col md:flex-row">
                <div className="relative h-64 overflow-hidden md:h-auto md:w-1/2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={IMAGES.grandFinale}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
                </div>
                <div className="flex flex-col justify-center p-8 md:w-1/2 md:p-12">
                  <div className="mb-2 flex items-center gap-2 text-tertiary">
                    <Icon name="calendar_today" className="text-sm" />
                    <span className="font-bold tracking-tight">DECEMBER 31, 2026</span>
                  </div>
                  <h2 className="mb-4 font-headline text-4xl leading-tight text-primary">
                    12/31 Grand Finale
                  </h2>
                  <p className="mb-8 leading-relaxed text-secondary">
                    The pinnacle of the debate season. The top 16 global seeds compete for the title
                    of Master Orator and a significant reward pool.
                  </p>
                  <div className="mb-8 grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-surface-container p-4">
                      <div className="mb-1 text-xs uppercase tracking-wider text-secondary">
                        Prize Pool
                      </div>
                      <div className="font-headline text-xl font-bold text-primary">$25,000 USD</div>
                    </div>
                    <div className="rounded-lg bg-surface-container p-4">
                      <div className="mb-1 text-xs uppercase tracking-wider text-secondary">
                        Status
                      </div>
                      <div className="font-headline text-xl font-bold text-tertiary">
                        Registration Open
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <button
                      type="button"
                      className="rounded-md bg-primary px-8 py-3 font-bold text-on-primary transition-colors hover:bg-primary-container"
                    >
                      Apply for Invite
                    </button>
                    <button
                      type="button"
                      className="rounded-md px-8 py-3 font-bold text-primary outline outline-1 outline-primary/20 transition-colors hover:bg-white"
                    >
                      View Bracket
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="mb-8 flex items-baseline justify-between">
              <h3 className="font-headline text-3xl text-white">Upcoming Series</h3>
              <span className="flex items-center gap-1 text-sm font-bold text-tertiary-fixed hover:underline">
                VIEW CALENDAR <Icon name="arrow_forward" className="text-xs" />
              </span>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {tournaments.map((t) => (
                <div
                  key={t.id}
                  className="group glass-panel flex h-full flex-col rounded-xl border border-white/10 p-8 transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                      t.id === "winter"
                        ? "bg-indigo-100 text-primary group-hover:bg-primary group-hover:text-white"
                        : t.id === "ai"
                          ? "bg-amber-100 text-tertiary group-hover:bg-tertiary group-hover:text-white"
                          : "bg-slate-100 text-slate-600 group-hover:bg-slate-600 group-hover:text-white"
                    }`}
                  >
                    <Icon name={t.icon} />
                  </div>
                  <h4 className="mb-2 font-headline text-2xl text-primary">{t.title}</h4>
                  <div className="mb-4 text-sm font-medium text-secondary">{t.dates}</div>
                  <p className="mb-8 flex-grow text-sm leading-relaxed text-secondary">
                    {t.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-200/40 pt-6">
                    <span className="text-xs font-bold text-slate-500">{t.seats}</span>
                    <span className="text-xs font-bold text-primary hover:text-tertiary">{t.cta}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <h3 className="mb-6 font-headline text-4xl text-white">
                Qualify for the <span className="italic text-tertiary-fixed">Lyceum Elite</span>
              </h3>
              <p className="mb-8 leading-loose text-slate-300">
                Tournament points directly contribute to your Global Rank. Reach &apos;Diamond&apos;
                tier to unlock exclusive access to high-stakes invitational matches and the
                Master&apos;s Lounge.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border-l-4 border-tertiary bg-primary/20 p-4">
                  <div className="flex items-center gap-4">
                    <Icon name="verified_user" className="text-tertiary" />
                    <span className="font-medium text-white">Earn Rank Points per Match</span>
                  </div>
                  <span className="font-bold text-tertiary">+15-50 RP</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border-l-4 border-primary-fixed bg-primary/20 p-4">
                  <div className="flex items-center gap-4">
                    <Icon name="military_tech" className="text-primary-fixed" />
                    <span className="font-medium text-white">Tournament Win Bonus</span>
                  </div>
                  <span className="font-bold text-primary-fixed">+200 RP</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  className="rounded-xl shadow-2xl grayscale transition-all duration-1000 hover:grayscale-0"
                  src={IMAGES.chessStrategy}
                />
                <div className="glass-panel absolute -bottom-6 -right-6 hidden rounded-lg border border-white/20 p-6 md:block">
                  <div className="mb-1 font-headline text-xl text-primary">Weekly Insight</div>
                  <div className="max-w-[200px] text-xs text-secondary">
                    &ldquo;True rhetoric is not the art of persuasion, but the pursuit of
                    truth.&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  );
}
