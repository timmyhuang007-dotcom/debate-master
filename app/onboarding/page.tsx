import Link from "next/link";
import { MarketingFooter } from "@/components/MarketingFooter";
import { IMAGES } from "@/lib/images";

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <nav className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#f2fbfd] px-8 dark:bg-slate-950">
        <Link href="/" className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white">
          Debate Masters
        </Link>
        <div className="flex items-center gap-4">
          <span className="font-label text-sm text-on-surface-variant">Onboarding: Intellectual Assessment</span>
          <Link href="/dashboard" className="text-on-surface-variant" aria-label="Close">
            <span className="material-symbols-outlined">close</span>
          </Link>
        </div>
      </nav>

      <main className="flex min-h-screen flex-col items-center pb-32 pt-24">
        <div className="mb-12 w-full max-w-4xl px-8">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <span className="font-label text-xs font-bold uppercase tracking-widest text-on-tertiary-container">
                Step 02 of 04
              </span>
              <h1 className="mt-1 font-headline text-4xl font-extrabold tracking-tight text-primary">Refining Your Dialectic</h1>
            </div>
            <div className="text-right">
              <span className="font-label text-sm text-on-surface-variant">Assessment Progress</span>
              <div className="mt-2 h-1.5 w-48 overflow-hidden bg-surface-container-highest">
                <div className="h-full w-1/2 bg-secondary-container" />
              </div>
            </div>
          </div>
        </div>

        <section className="grid w-full max-w-4xl grid-cols-1 gap-12 px-8 md:grid-cols-12">
          <div className="hidden md:col-span-4 md:block">
            <div className="sticky top-32 space-y-8">
              <div className="h-px w-12 bg-outline-variant" />
              <p className="font-headline text-lg italic leading-relaxed text-on-surface-variant">
                &quot;The highest form of human excellence is to question oneself and others.&quot;
              </p>
              <div className="border-l-4 border-on-tertiary-container bg-surface-container-low p-6">
                <h4 className="mb-2 font-headline text-sm font-bold">The Lyceum Method</h4>
                <p className="text-xs leading-relaxed text-on-surface-variant opacity-80">
                  Our assessment uses a proprietary algorithm to map your cognitive biases and rhetorical strengths. Answer with
                  intellectual honesty.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                className="h-64 w-full object-cover opacity-40 grayscale"
                src={IMAGES.onboardingMarble}
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="space-y-10">
              <div>
                <h2 className="mb-6 flex items-start gap-4 font-headline text-2xl font-bold">
                  <span className="font-black text-secondary">01.</span>
                  How do you typically structure a rebuttal in a high-stakes environment?
                </h2>
                <div className="space-y-3">
                  {[
                    {
                      t: "Direct Contradiction",
                      d: "Focusing immediately on the factual inaccuracies of the opponent.",
                    },
                    {
                      t: "The Steelman Method",
                      d: "Building the strongest version of their argument before dismantling it.",
                    },
                    {
                      t: "Strategic Concession",
                      d: "Agreeing with secondary points to redirect the primary resolution.",
                    },
                  ].map((o) => (
                    <label
                      key={o.t}
                      className="group/choice flex cursor-pointer items-center border border-transparent bg-surface-container-lowest p-5 transition-all hover:border-outline-variant"
                    >
                      <input className="h-5 w-5 accent-secondary" name="rebuttal" type="radio" />
                      <div className="ml-4">
                        <span className="block font-headline font-bold text-primary">{o.t}</span>
                        <span className="block text-sm text-on-surface-variant">{o.d}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-6 flex items-start gap-4 font-headline text-2xl font-bold">
                  <span className="font-black text-secondary">02.</span>
                  Rate your familiarity with informal fallacies (e.g., Ad Hominem, Slippery Slope).
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: "Novice", s: "I've heard the terms" },
                    { k: "Practitioner", s: "Can identify them" },
                    { k: "Adept", s: "I avoid and counter them", on: true },
                    { k: "Scholar", s: "Deep academic mastery" },
                  ].map((o) => (
                    <button
                      key={o.k}
                      type="button"
                      className={`border p-4 text-center transition-colors ${
                        o.on ? "border-secondary ring-1 ring-secondary" : "border-outline-variant/20 hover:border-secondary"
                      } bg-surface-container-lowest`}
                    >
                      <span className="block font-headline font-bold">{o.k}</span>
                      <span className="text-[10px] uppercase tracking-tighter opacity-60">{o.s}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-8 pt-8 md:flex-row">
                <div className="flex gap-4">
                  <Link
                    href="/dashboard"
                    className="border border-outline-variant/30 px-8 py-4 font-headline font-bold text-on-surface hover:bg-surface-container-low"
                  >
                    Previous Stage
                  </Link>
                  <Link
                    href="/dashboard"
                    className="rounded-xl bg-primary px-10 py-4 font-headline font-bold text-on-primary hover:opacity-90"
                  >
                    Submit Dialectic
                  </Link>
                </div>
                <p className="max-w-[200px] text-right text-xs text-on-surface-variant">
                  By proceeding, you agree to our <span className="underline">Ethical Conduct</span> guidelines.
                </p>
              </div>
            </div>

            <div className="mt-24 rounded-xl bg-surface-container p-8">
              <div className="mb-8">
                <h3 className="font-headline text-3xl font-black tracking-tight">Interim Profile Analysis</h3>
                <p className="font-label text-on-surface-variant">Based on your Dialectic Input #024</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex min-h-[200px] flex-col justify-between border-l-4 border-on-tertiary-container bg-surface-container-lowest p-6 md:col-span-2">
                  <div>
                    <span className="font-label text-[10px] font-bold uppercase tracking-widest text-on-tertiary-container">
                      Primary Strength
                    </span>
                    <h4 className="mt-1 font-headline text-xl font-bold">Analytical Precision</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    You demonstrate a high capacity for identifying logical inconsistencies in complex datasets. You are best
                    suited for the <strong>Arena: Technical Ethics</strong>.
                  </p>
                </div>
                <div className="flex flex-col justify-between bg-primary-container p-6 text-on-primary-container">
                  <span className="font-label text-[10px] font-bold uppercase tracking-widest text-on-primary-fixed-variant">
                    Growth Vector
                  </span>
                  <div className="mt-4">
                    <h4 className="font-headline text-lg font-bold text-white">Rhetorical Empathy</h4>
                    <div className="mt-2 h-1 w-full bg-white/10">
                      <div className="h-full w-[35%] bg-secondary-container" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-surface-container-lowest p-6">
                  <div className="rounded-full bg-secondary-fixed p-3">
                    <span className="material-symbols-outlined text-on-secondary-container">psychology</span>
                  </div>
                  <div>
                    <h4 className="font-headline text-sm font-bold">Suggested Path</h4>
                    <p className="text-xs text-on-surface-variant">Sophist Module IV: Persuasion</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center border border-outline-variant/10 bg-surface-container-lowest p-6">
                  <span className="mb-1 text-xs text-on-surface-variant">Starting Rank</span>
                  <span className="font-headline text-2xl font-black text-secondary">The Architect</span>
                </div>
                <div className="flex flex-col justify-center border border-outline-variant/10 bg-surface-container-lowest p-6">
                  <span className="mb-1 text-xs text-on-surface-variant">XP Multiplier</span>
                  <span className="font-headline text-2xl font-black text-primary">1.2x</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
