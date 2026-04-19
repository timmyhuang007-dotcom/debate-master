"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ArenaArgument, ArenaArgumentSide } from "@/lib/data";

const SIDE_STORAGE_KEY = "debate-arena-my-side";

type Props = {
  resolution: string;
  phase: string;
  phaseProgressPct: number;
  elapsedLabel: string;
  initialArguments: ArenaArgument[];
};

type ThreadItem = ArenaArgument & { isMine: boolean };

function readStoredSide(): ArenaArgumentSide | null {
  if (typeof window === "undefined") return null;
  const v = sessionStorage.getItem(SIDE_STORAGE_KEY);
  if (v === "pro" || v === "con") return v;
  return null;
}

export function ArenaArgumentExchange({
  resolution,
  phase,
  phaseProgressPct,
  elapsedLabel,
  initialArguments,
}: Props) {
  const [mySide, setMySide] = useState<ArenaArgumentSide | null>(null);
  const [argumentsList, setArgumentsList] = useState<ThreadItem[]>(() =>
    initialArguments.map((a) => ({ ...a, isMine: false })),
  );
  const [draft, setDraft] = useState("");
  const [opponentLoading, setOpponentLoading] = useState(false);
  const [opponentError, setOpponentError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stored = readStoredSide();
    if (stored) setMySide(stored);
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [argumentsList.length]);

  function chooseSide(side: ArenaArgumentSide) {
    setMySide(side);
    try {
      sessionStorage.setItem(SIDE_STORAGE_KEY, side);
    } catch {
      /* ignore quota */
    }
  }

  async function send() {
    if (!mySide || opponentLoading) return;
    const body = draft.trim();
    if (!body) return;
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `arg-${Date.now()}`;
    const userArg: ArenaArgument = { id, side: mySide, body };
    const threadForApi = [...argumentsList.map(({ id: aid, side, body: b }) => ({ id: aid, side, body: b })), userArg];

    setArgumentsList((prev) => [...prev, { ...userArg, isMine: true }]);
    setDraft("");
    setOpponentError(null);
    setOpponentLoading(true);

    try {
      const res = await fetch("/api/arena/opponent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resolution,
          userSide: mySide,
          arguments: threadForApi,
        }),
      });
      const data = (await res.json()) as
        | { argument: ArenaArgument; model?: string }
        | { error: string };

      if (!res.ok || "error" in data) {
        const msg = "error" in data ? data.error : "Request failed";
        throw new Error(msg);
      }

      const opp = data.argument;
      setArgumentsList((prev) => [...prev, { ...opp, isMine: false }]);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Could not get opponent reply";
      setOpponentError(msg);
    } finally {
      setOpponentLoading(false);
    }
  }

  return (
    <section className="arena-hud relative flex min-h-[500px] flex-col overflow-hidden rounded-xl">
      <div className="shrink-0 space-y-4 border-b border-white/20 p-6 text-center">
        <h2 className="font-headline text-2xl font-bold">Phase: {phase}</h2>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
          <div className="h-full bg-secondary transition-all" style={{ width: `${phaseProgressPct}%` }} />
        </div>
        <p className="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">{elapsedLabel}</p>
      </div>

      <div className="scrollbar-hide min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-6 sm:px-6">
        {argumentsList.map((arg) => (
          <article
            key={arg.id}
            className={`relative overflow-hidden rounded-xl bg-surface-container-low p-5 text-left shadow-sm ${
              arg.side === "pro" ? "border-l-4 border-tertiary-fixed-dim" : "border-l-4 border-secondary"
            }`}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-label text-[10px] font-bold uppercase tracking-widest ${
                  arg.side === "pro" ? "text-on-tertiary-container" : "text-secondary"
                }`}
              >
                {arg.side === "pro" ? "Pro" : "Con"}
              </span>
              {arg.isMine ? (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 font-label text-[10px] font-bold uppercase text-primary">
                  You
                </span>
              ) : (
                <span className="rounded-full bg-surface-container-highest px-2 py-0.5 font-label text-[10px] font-bold uppercase text-on-surface-variant">
                  Opponent
                </span>
              )}
            </div>
            <p className="font-body text-sm leading-relaxed text-on-surface">{arg.body}</p>
          </article>
        ))}
        {opponentLoading ? (
          <div className="rounded-xl border border-dashed border-outline-variant/50 bg-surface-container-highest/50 p-5 text-center font-body text-sm text-on-surface-variant">
            Opponent is replying…
          </div>
        ) : null}
        <div ref={listEndRef} />
      </div>

      <div className="shrink-0 border-t border-outline-variant/30 bg-surface-container-lowest p-4 sm:p-5">
        {mySide == null ? (
          <div className="space-y-4">
            <div className="text-center">
              <p className="font-headline text-base font-bold text-on-surface">Choose your side</p>
              <p className="mt-1 font-body text-sm text-on-surface-variant">
                You will only argue for this side for the rest of this session.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => chooseSide("pro")}
                className="rounded-xl border-2 border-tertiary-fixed-dim bg-tertiary-fixed-dim/10 px-4 py-4 font-headline text-sm font-bold text-on-tertiary-container transition-all hover:bg-tertiary-fixed-dim/20"
              >
                Pro
              </button>
              <button
                type="button"
                onClick={() => chooseSide("con")}
                className="rounded-xl border-2 border-secondary bg-secondary/10 px-4 py-4 font-headline text-sm font-bold text-secondary transition-all hover:bg-secondary/20"
              >
                Con
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Your side (locked)
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-label text-[10px] font-bold uppercase ${
                  mySide === "pro" ? "bg-tertiary-fixed-dim/30 text-on-tertiary-container" : "bg-secondary/15 text-secondary"
                }`}
              >
                {mySide === "pro" ? "Pro" : "Con"}
              </span>
            </div>
            {opponentError ? (
              <p className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-body text-sm text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-100">
                {opponentError}
              </p>
            ) : null}
            <div className="rounded-xl border border-outline-variant/40 bg-white/80 p-3 shadow-inner dark:bg-slate-900/40">
              <label htmlFor="arena-next-argument" className="sr-only">
                Write your next argument
              </label>
              <textarea
                id="arena-next-argument"
                rows={4}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={`Write your ${mySide === "pro" ? "Pro" : "Con"} argument…`}
                className="w-full resize-none border-0 bg-transparent font-body text-sm leading-relaxed text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-0"
              />
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-outline-variant/20 pt-3">
                <p className="font-label text-[10px] text-on-surface-variant">Ctrl+Enter to send</p>
                <button
                  type="button"
                  onClick={send}
                disabled={!draft.trim() || opponentLoading}
                className="rounded-xl bg-primary px-5 py-2.5 font-headline text-sm font-bold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {opponentLoading ? "Waiting…" : "Send"}
              </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
