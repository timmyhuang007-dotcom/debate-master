"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { IMAGES } from "@/lib/images";

const durations = ["10min", "15min", "20min", "25min"] as const;
const langs = ["English (US)", "Latin (Vulgate)", "Mandarin", "German"] as const;

export function LobbyClient() {
  const [duration, setDuration] = useState<(typeof durations)[number]>("10min");
  const [lang, setLang] = useState<(typeof langs)[number]>("English (US)");
  const [resolution, setResolution] = useState("");

  return (
    <>
      <header className="mb-12">
        <h1 className="mb-4 font-headline text-5xl font-extrabold tracking-tighter text-primary md:text-6xl">
          Setup your <span className="italic text-secondary">Masterpiece.</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
          The Modern Lyceum awaits. Configure your parameters to challenge the world&apos;s sharpest minds or sophisticated
          AI constructs.
        </p>
      </header>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border-l-4 border-tertiary bg-surface-container-low p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">schedule</span>
                <h3 className="font-headline text-xl font-bold">Temporal Bound</h3>
              </div>
              <div className="space-y-6">
                <input
                  className="accent-secondary mb-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-variant"
                  max={25}
                  min={5}
                  step={5}
                  type="range"
                  defaultValue={10}
                />
                <div className="flex flex-wrap gap-2">
                  {durations.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`rounded-lg border-2 px-4 py-2 text-sm font-bold ${
                        duration === d
                          ? "border-primary bg-white text-primary"
                          : "border-outline-variant font-medium text-on-surface-variant hover:bg-white"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-2 text-[10px] font-bold uppercase tracking-widest text-outline-variant">
                  <span>Min: 5m</span>
                  <span>Max: 25m</span>
                </div>
              </div>
            </div>
            <div className="rounded-xl border-l-4 border-on-tertiary-container bg-surface-container-low p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-on-tertiary-container">language</span>
                <h3 className="font-headline text-xl font-bold">Lexicon</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {langs.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`rounded-lg border px-4 py-2 text-sm ${
                      lang === l
                        ? "border-outline-variant bg-white font-bold text-primary"
                        : "border-outline-variant font-medium text-on-surface-variant hover:bg-white"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="mb-1 font-headline text-2xl font-bold">Debate Resolution</h3>
                <p className="text-sm italic text-on-surface-variant">Define the thesis to be dissected.</p>
              </div>
              <span className="material-symbols-outlined text-4xl text-outline-variant">edit_note</span>
            </div>
            <textarea
              className="mb-6 w-full border-0 border-b-2 border-outline-variant bg-transparent font-headline text-2xl font-bold placeholder:text-surface-dim focus:border-primary focus:ring-0"
              placeholder="Enter your resolution..."
              rows={3}
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
            />
            <div className="flex flex-wrap gap-3">
              {["Ethics", "Policy", "Metaphysics"].map((t) => (
                <span
                  key={t}
                  className="rounded bg-surface-container px-3 py-1 text-xs font-bold uppercase text-on-surface-variant"
                >
                  {t}
                </span>
              ))}
              <button type="button" className="text-xs font-bold uppercase text-secondary underline">
                + Add Tag
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-primary-container p-1">
            <div className="debate-glass rounded-lg p-8">
              <div className="mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">smart_toy</span>
                <h3 className="font-headline text-xl font-bold text-primary">Synthetics (AI Moderators)</h3>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="cursor-pointer rounded-lg border-2 border-primary bg-white/40 p-4 transition-all hover:bg-white/60">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-xs font-bold text-white">
                      V4
                    </div>
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  </div>
                  <h4 className="text-sm font-bold">Socrates Engine</h4>
                  <p className="mt-1 text-[10px] uppercase text-on-surface-variant">Elenctic Method</p>
                </div>
                <div className="cursor-pointer rounded-lg border border-white/40 bg-white/20 p-4 hover:bg-white/40">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-on-tertiary-container text-xs font-bold text-white">
                      α
                    </div>
                  </div>
                  <h4 className="text-sm font-bold">Rhetoric Labs</h4>
                  <p className="mt-1 text-[10px] uppercase text-on-surface-variant">Persuasion Logic</p>
                </div>
                <div className="cursor-pointer rounded-lg border border-white/40 bg-white/20 p-4 hover:bg-white/40">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary text-xs font-bold text-white">
                      Ω
                    </div>
                  </div>
                  <h4 className="text-sm font-bold">The Arbiter</h4>
                  <p className="mt-1 text-[10px] uppercase text-on-surface-variant">Formal Verification</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-xl bg-surface-container p-8">
            <h3 className="mb-6 font-headline text-xl font-bold">Formation</h3>
            <div className="mb-8 grid grid-cols-2 gap-4">
              <button className="rounded-xl border-2 border-primary bg-white p-4 text-center shadow-sm transition-all group" type="button">
                <div className="mb-1 text-xl font-bold text-primary">1 v 1</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Classic Duel</div>
              </button>
              <button className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-4 text-center transition-all hover:bg-white" type="button">
                <div className="mb-1 text-xl font-bold text-on-surface-variant">2 v 2</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Collab</div>
              </button>
              <button className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-4 text-center transition-all hover:bg-white" type="button">
                <div className="mb-1 text-xl font-bold text-on-surface-variant">3 v 3</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Parliamentary</div>
              </button>
              <button className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-4 text-center transition-all hover:bg-white" type="button">
                <div className="mb-1 text-xl font-bold text-on-surface-variant">2v2v2</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Triad Conflict</div>
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-white p-3">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="h-8 w-8 rounded bg-surface-container-low" src={IMAGES.lobbyAvatarYou} />
                  <span className="text-sm font-bold">You (Pro)</span>
                </div>
                <span className="material-symbols-outlined text-sm text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                  shield
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3">
                <div className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined">person_add</span>
                  <span className="text-sm font-medium">Invite Opponent...</span>
                </div>
              </div>
            </div>
          </div>
          <Link
            href={
              resolution.trim()
                ? `/arena?resolution=${encodeURIComponent(resolution.trim())}`
                : "/arena"
            }
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-primary py-6 font-headline text-xl font-extrabold text-white shadow-lg transition-all active:scale-95"
          >
            Enter the Arena
            <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </>
  );
}
