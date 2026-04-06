import Link from "next/link";
import { ArenaTopNav } from "@/components/ArenaTopNav";
import { getArenaSnapshot } from "@/lib/data";
import { IMAGES } from "@/lib/images";

export default async function ArenaPage() {
  const a = await getArenaSnapshot();

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <ArenaTopNav />
      <main className="mx-auto min-h-screen max-w-7xl px-6 pb-12 pt-24 lg:px-12">
        <header className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="mb-2 block font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Current Resolution
            </span>
            <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight text-primary lg:text-5xl">
              {a.resolution}
            </h1>
          </div>
          <div className="flex flex-col items-end lg:col-span-4">
            <div className="arena-hud flex items-center gap-4 rounded-xl border border-white/20 px-6 py-4 shadow-sm">
              <span className="material-symbols-outlined text-3xl text-secondary">timer</span>
              <div>
                <div className="font-label text-xs font-bold uppercase text-secondary">Cross Fire Remaining</div>
                <div className="font-headline text-3xl font-black tabular-nums">{a.crossFireRemaining}</div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-3">
            <section className="relative overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-6">
              <div className="absolute bottom-0 left-0 top-0 w-1 bg-tertiary-container" />
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-headline text-lg font-bold">Presenting Pro</h3>
                <span className="rounded bg-tertiary-container px-2 py-1 text-[10px] font-bold text-on-tertiary-container">LIVE</span>
              </div>
              <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-surface-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-full w-full object-cover" src={IMAGES.arenaPro} />
              </div>
              <p className="line-clamp-3 font-body text-xs leading-relaxed text-on-surface-variant">
                &quot;Automation isn&apos;t coming; it&apos;s here. UBI provides the structural floor necessary...&quot;
              </p>
            </section>
            <section className="flex h-[400px] flex-col rounded-xl border border-outline-variant/30 bg-surface-container-low p-6">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-label text-xs font-bold uppercase text-on-surface-variant">Private Notes</h4>
                <span className="material-symbols-outlined text-sm text-on-surface-variant">edit_note</span>
              </div>
              <textarea
                className="scrollbar-hide flex-grow resize-none rounded bg-white/50 p-2 font-body text-sm focus:ring-0"
                placeholder="Draft your rebuttal here..."
              />
              <div className="mt-4 flex gap-2">
                <button type="button" className="flex-1 rounded border border-outline-variant py-2 text-[10px] font-bold uppercase tracking-wider bg-white hover:bg-slate-50">
                  Clear
                </button>
                <button type="button" className="flex-1 rounded bg-primary py-2 text-[10px] font-bold uppercase tracking-wider text-white hover:opacity-90">
                  Save
                </button>
              </div>
            </section>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <section className="arena-hud relative flex min-h-[500px] flex-col items-center justify-between overflow-hidden rounded-xl p-8 text-center">
              <div className="w-full space-y-4">
                <h2 className="font-headline text-2xl font-bold">Phase: {a.phase}</h2>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                  <div className="h-full bg-secondary" style={{ width: `${a.phaseProgressPct}%` }} />
                </div>
                <p className="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">{a.elapsedLabel}</p>
              </div>
              <div className="my-8 grid w-full grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/20 bg-white/40 p-4">
                  <p className="mb-1 font-label text-[10px] font-bold uppercase text-slate-500">Rebuttal Alpha</p>
                  <div className="font-headline text-2xl font-black">02:00</div>
                  <div className="mt-2 h-1 w-full rounded bg-slate-200">
                    <div className="h-full w-full bg-tertiary-container" />
                  </div>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/40 p-4">
                  <p className="mb-1 font-label text-[10px] font-bold uppercase text-slate-500">Final Summary</p>
                  <div className="font-headline text-2xl font-black">03:30</div>
                  <div className="mt-2 h-1 w-full rounded bg-slate-200">
                    <div className="h-full w-0 bg-slate-300" />
                  </div>
                </div>
              </div>
              <div className="flex w-full gap-4">
                {[
                  { icon: "back_hand", label: "Point of Order" },
                  { icon: "priority_high", label: "Request Clarification" },
                  { icon: "database", label: "Cite Evidence" },
                ].map((x) => (
                  <button
                    key={x.label}
                    type="button"
                    className="group flex flex-1 flex-col items-center rounded-2xl border border-white/30 bg-white/20 p-6 transition-all hover:bg-white/40"
                  >
                    <span className="material-symbols-outlined mb-2 text-3xl text-secondary transition-transform group-hover:scale-110">
                      {x.icon}
                    </span>
                    <span className="font-label text-xs font-bold">{x.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex w-full items-center justify-between border-t border-white/20 px-4 pt-8">
                <div className="text-left">
                  <span className="font-label text-[10px] font-bold uppercase text-on-surface-variant">Upcoming</span>
                  <span className="block font-headline text-sm font-bold">Rebuttal (10m)</span>
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
                  <div className="h-2 w-2 rounded-full bg-surface-container-highest" />
                  <div className="h-2 w-2 rounded-full bg-surface-container-highest" />
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-6 lg:col-span-3">
            <section className="relative overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-6">
              <div className="absolute bottom-0 right-0 top-0 w-1 bg-secondary" />
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-headline text-lg font-bold">Presenting Con</h3>
                <span className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold text-slate-400">WAITING</span>
              </div>
              <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-surface-container grayscale">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-full w-full object-cover" src={IMAGES.arenaCon} />
              </div>
              <p className="line-clamp-3 font-body text-xs italic leading-relaxed text-on-surface-variant">
                Opposition is preparing a counter-claim regarding inflationary pressure...
              </p>
            </section>
            <section className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-6">
              <h4 className="mb-4 font-label text-xs font-bold uppercase text-on-surface-variant">Team Script: Con</h4>
              <div className="scrollbar-hide max-h-[350px] space-y-4 overflow-y-auto">
                {[
                  { k: "Counter 1", t: "The risk of hyper-inflation and loss of purchasing power." },
                  { k: "Counter 2", t: "The psychological impact of decoupling survival from productivity." },
                  { k: "Counter 3", t: "Administrative complexity and corruption risks.", dim: true },
                ].map((c) => (
                  <div
                    key={c.k}
                    className={`rounded border-r-2 border-secondary bg-white p-3 shadow-sm ${c.dim ? "opacity-60" : ""}`}
                  >
                    <span className="mb-1 block text-[10px] font-bold text-secondary">{c.k}</span>
                    <p className="text-xs">{c.t}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="mt-12">
          <div className="relative overflow-hidden rounded-xl bg-primary-container text-white shadow-2xl">
            <div className="absolute right-0 top-0 p-8 opacity-5">
              <span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                psychology
              </span>
            </div>
            <div className="relative z-10 p-8 lg:p-12">
              <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <span className="material-symbols-outlined text-2xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                      smart_toy
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline text-3xl font-bold">AI Bot Judge 2.0</h2>
                    <p className="font-label text-xs uppercase tracking-widest text-on-primary-container">
                      Deep Learning Argumentative Engine
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="min-w-[120px] rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <p className="mb-1 text-[10px] font-bold uppercase text-on-primary-container">Sentiment</p>
                    <p className="font-headline text-xl font-bold text-tertiary-fixed">Analytical</p>
                  </div>
                  <div className="min-w-[120px] rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <p className="mb-1 text-[10px] font-bold uppercase text-on-primary-container">Confidence</p>
                    <p className="font-headline text-xl font-bold text-secondary-fixed">92%</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                <div className="space-y-8">
                  <div>
                    <h4 className="mb-4 flex items-center gap-2 font-headline text-lg font-bold">
                      <span className="material-symbols-outlined text-tertiary-fixed">balance</span>
                      Logic &amp; Flow
                    </h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                          <span>PRO TEAM</span>
                          <span>88%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-800">
                          <div className="h-full w-[88%] bg-tertiary-fixed-dim transition-all" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                          <span>CON TEAM</span>
                          <span>74%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-800">
                          <div className="h-full w-[74%] bg-secondary transition-all" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-4 flex items-center gap-2 font-headline text-lg font-bold">
                      <span className="material-symbols-outlined text-error">report_problem</span>
                      Fallacy Counter
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                        <p className="text-[10px] font-bold uppercase text-on-primary-container">Pro</p>
                        <div className="text-2xl font-black text-white">01</div>
                        <p className="mt-1 text-[9px] italic text-on-primary-container">Straw Man detected</p>
                      </div>
                      <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                        <p className="text-[10px] font-bold uppercase text-on-primary-container">Con</p>
                        <div className="text-2xl font-black text-secondary">03</div>
                        <p className="mt-1 text-[9px] italic text-on-primary-container">Slippery Slope (x2)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-6 lg:col-span-2">
                  <div className="flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                    <div className="mb-6 flex items-start justify-between">
                      <h4 className="font-headline text-lg font-bold">Neural Feedback Loop</h4>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 animate-ping rounded-full bg-green-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-on-primary-container">
                          Real-time Stream
                        </span>
                      </div>
                    </div>
                    <p className="mb-6 font-body text-sm leading-relaxed text-on-primary-container">
                      <span className="mb-2 block font-bold text-white">Synthesis:</span>
                      The Pro team has established a strong empirical foundation regarding automation trends. However, the{" "}
                      <span className="text-secondary-fixed underline decoration-dotted">Sentiment Analysis</span> indicates a
                      rising defensive tone in the Pro response, while the Con team maintains a highly composed, albeit
                      fallacious, rhetorical posture.
                    </p>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-lg bg-white/5 p-4">
                        <h5 className="mb-2 text-[10px] font-bold uppercase text-white">Pro Tone Map</h5>
                        <div className="flex h-8 items-end gap-1">
                          {[50, 75, 100, 66, 33].map((h, i) => (
                            <div key={i} className="w-full bg-tertiary-fixed" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                        <p className="mt-2 text-[9px] text-on-primary-container">High Intensity / Persuasive</p>
                      </div>
                      <div className="rounded-lg bg-white/5 p-4">
                        <h5 className="mb-2 text-[10px] font-bold uppercase text-white">Con Tone Map</h5>
                        <div className="flex h-8 items-end gap-1">
                          {[25, 33, 50, 50, 33].map((h, i) => (
                            <div key={i} className="w-full bg-secondary" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                        <p className="mt-2 text-[9px] text-on-primary-container">Low Intensity / Skeptical</p>
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {["SYLLOGISM DETECTED", "DATA-BACKED CLAIM", "LOGICAL FALLACY RISK", "RHETORICAL AGILITY"].map((t, i) => (
                        <div
                          key={t}
                          className={`rounded-full border px-3 py-1 text-[10px] font-bold ${
                            i === 2
                              ? "border-error/20 bg-error/20 text-error-container"
                              : i === 3
                                ? "border-secondary/20 bg-secondary/20 text-secondary-fixed"
                                : "border-white/10 bg-white/10"
                          }`}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
                <div className="text-center md:text-left">
                  <p className="mb-1 font-label text-xs uppercase tracking-[0.2em] text-on-primary-container">Projected Winner</p>
                  <p className="font-headline text-3xl font-black text-secondary-fixed">Tied / Advantage Pro (+1.2 pts)</p>
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-all hover:bg-white/10"
                  >
                    Review AI Logs
                  </button>
                  <button
                    type="button"
                    className="rounded-xl bg-secondary px-8 py-4 text-sm font-bold tracking-tight text-white shadow-lg shadow-secondary/20 transition-all hover:brightness-110 active:scale-95"
                  >
                    Submit Final Verdict Arguments
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex w-full flex-col items-center justify-between gap-6 bg-black px-8 py-12 md:flex-row">
        <div className="font-headline text-xl font-bold text-[#944a00]">Debate Masters</div>
        <div className="flex flex-wrap justify-center gap-8">
          {["Privacy Policy", "Terms of Service", "Ethical Conduct", "Community Guidelines"].map((l) => (
            <Link key={l} href="#" className="font-body text-[10px] uppercase tracking-widest text-slate-500 hover:text-white">
              {l}
            </Link>
          ))}
        </div>
        <div className="font-body text-[10px] uppercase tracking-widest text-slate-500">
          © {new Date().getFullYear()} Debate Masters. The Modern Lyceum.
        </div>
      </footer>
    </div>
  );
}
