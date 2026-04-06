import Link from "next/link";
import { IMAGES } from "@/lib/images";
import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <MarketingNav />
      <section className="relative overflow-hidden px-8 pb-20 pt-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="z-10 lg:col-span-7">
            <span className="mb-6 inline-block rounded-full bg-secondary px-4 py-1 font-label text-xs font-normal uppercase tracking-widest text-white">
              Master the Art of Discourse
            </span>
            <h1 className="mb-8 font-headline text-6xl font-extrabold leading-[1.1] tracking-tight text-primary md:text-7xl">
              Architect Your <br />
              <span className="text-secondary">Next Argument.</span>
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-on-surface-variant">
              A modern digital Lyceum built for high-stakes reasoning. Refine your logic against elite AI bots and
              real-world adversaries in a structured, professional arena.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/lobby"
                className="rounded-xl bg-primary px-8 py-4 font-headline text-lg font-bold text-white transition-transform active:scale-95"
              >
                Enter The Arena
              </Link>
              <Link
                href="/onboarding"
                className="rounded-xl border-2 border-outline-variant bg-transparent px-8 py-4 font-headline text-lg font-bold text-primary transition-colors hover:bg-surface-container-low"
              >
                View Curriculums
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 font-label text-sm text-on-tertiary-container">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              3-month free trial for all new scholars
            </p>
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-primary-container shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="h-full w-full object-cover opacity-60" src={IMAGES.landingLibrary} />
              <div className="arena-hud absolute inset-0 flex flex-col justify-end p-8">
                <div className="rounded-lg border-l-4 border-tertiary bg-surface-container-lowest p-6 shadow-sm">
                  <p className="mb-2 font-headline text-lg font-bold">Current Motion:</p>
                  <p className="font-body italic text-on-surface">
                    &quot;This house believes that AI should be granted legal personhood status by 2030.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-outline-variant/20 bg-surface-container-lowest py-24 px-8" id="how-it-works">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-headline text-4xl font-bold">How It Works</h2>
            <p className="mx-auto max-w-2xl text-on-surface-variant">
              Mastering debate is a journey. Our platform guides you through every step of rhetorical development.
            </p>
          </div>
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 -z-0 hidden h-0.5 bg-outline-variant/30 md:block" />
            {[
              { n: "1", title: "Case Prep", desc: "Use our AI researchers to gather evidence and structure your opening arguments.", circle: "bg-primary text-white" },
              { n: "2", title: "Socratic Sparring", desc: 'Face our "Lysis" AI to pressure-test your logic before heading into live competition.', circle: "bg-secondary text-white" },
              { n: "3", title: "The Live Arena", desc: "Engage in moderated matches with real opponents in your chosen debate format.", circle: "bg-tertiary-container text-white" },
              { n: "4", title: "Deep Analysis", desc: "Receive automated transcripts and logic heatmaps to refine your future performances.", circle: "bg-primary-fixed-dim text-primary" },
            ].map((s) => (
              <div key={s.n} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-surface font-headline text-2xl font-bold ${s.circle}`}
                >
                  {s.n}
                </div>
                <h3 className="mb-3 font-headline text-xl font-bold">{s.title}</h3>
                <p className="text-sm text-on-surface-variant">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center font-headline text-4xl font-bold">Engineered for Excellence</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border-b-4 border-on-tertiary-container bg-surface-container-lowest p-10 md:col-span-2">
              <div>
                <span className="material-symbols-outlined mb-6 text-4xl text-on-tertiary-container">smart_toy</span>
                <h3 className="mb-4 font-headline text-3xl font-bold">Socratic AI Training</h3>
                <p className="max-w-md text-lg leading-relaxed text-on-surface-variant">
                  Practice 24/7 against custom-tuned AI models designed to find even the smallest logical fallacies in
                  your reasoning.
                </p>
              </div>
              <div className="mt-12 flex gap-2">
                <span className="rounded-lg bg-surface-container px-3 py-1 text-xs font-bold uppercase">Inductive Reasoning</span>
                <span className="rounded-lg bg-surface-container px-3 py-1 text-xs font-bold uppercase">Dialectics</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl bg-primary p-10 text-center text-white">
              <span className="material-symbols-outlined mb-6 text-5xl text-secondary">groups</span>
              <h3 className="mb-4 font-headline text-2xl font-bold">Elite Matchups</h3>
              <p className="text-sm text-on-primary-container">
                Face off against global debaters in structured formats including British Parliamentary and Lincoln-Douglas.
              </p>
            </div>
            <div className="rounded-xl border-l-4 border-secondary bg-surface-container-highest p-10">
              <span className="material-symbols-outlined mb-6 text-4xl text-secondary">gavel</span>
              <h3 className="mb-4 font-headline text-2xl font-bold">Skill Modules</h3>
              <ul className="space-y-4">
                {["Rhetorical Flair", "Evidence Synthesis", "Cross-Examination"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary">check_circle</span>
                    <span className="font-label text-sm">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-surface-container-lowest md:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" src={IMAGES.landingAnalytics} />
              <div className="relative z-10 flex h-full flex-col justify-center p-10">
                <h3 className="mb-4 font-headline text-3xl font-bold">Deep Logic Analytics</h3>
                <p className="max-w-lg text-lg text-on-surface-variant">
                  Every debate is transcribed and analyzed. Receive a heatmap of your persuasive power and logical consistency
                  across 12 key metrics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center font-headline text-4xl font-bold">Trusted by the Community</h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              { border: "border-secondary", stars: "text-secondary" },
              { border: "border-tertiary", stars: "text-on-tertiary-container" },
              { border: "border-primary", stars: "text-primary" },
            ].map((c, i) => (
              <div
                key={i}
                className={`rounded-xl border-t-4 ${c.border} bg-surface-container-lowest p-8 shadow-sm`}
              >
                <div className={`mb-4 flex gap-1 ${c.stars}`}>
                  {[1, 2, 3, 4, 5].map((x) => (
                    <span key={x} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <p className="mb-6 italic text-on-surface">
                  {i === 0 &&
                    `"Debate Masters has revolutionized how our team preps. The AI's ability to spot logical fallacies in real-time is unlike anything I've seen in twenty years of coaching."`}
                  {i === 1 &&
                    `"The analytics provide objective feedback that was previously impossible. My students can now see exactly where their arguments lose steam and why."`}
                  {i === 2 &&
                    `"Finally, a digital space that respects the tradition of formal discourse. The matchmaking system ensures high-quality, intellectually honest competition."`}
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-slate-200" />
                  <div>
                    <p className="font-bold">
                      {i === 0 ? "Dr. Eleanor Vance" : i === 1 ? "Marcus Thorne" : "Sarah Jenkins"}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-outline">
                      {i === 0
                        ? "Oxford Union Head Coach"
                        : i === 1
                          ? "National Forensics League Director"
                          : "Parliamentary Debate Champion"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-8 py-24" id="join">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-headline text-5xl font-extrabold leading-tight">
              Join the Ranks of the <span className="text-secondary">Intellectual Elite.</span>
            </h2>
            <p className="mb-8 text-lg text-on-surface-variant">
              Create your profile today and claim your 3-month free trial. Access the Lyceum and start your journey toward
              master-level discourse.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary-fixed">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified_user
                  </span>
                </div>
                <div>
                  <h4 className="font-headline font-bold">Secure Verification</h4>
                  <p className="text-sm text-on-surface-variant">Phone-based 2FA keeps our arena safe from bad actors and bots.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-tertiary-fixed">
                  <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                    workspace_premium
                  </span>
                </div>
                <div>
                  <h4 className="font-headline font-bold">Provisional Membership</h4>
                  <p className="text-sm text-on-surface-variant">Instant access to Silver tier features for the first 90 days.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-xl border-t-8 border-primary bg-surface-container-lowest p-10 shadow-sm">
            <form className="space-y-6" action="/dashboard">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs uppercase tracking-widest text-outline">Unique Username</label>
                  <input
                    className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                    placeholder="TheArchitect_42"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs uppercase tracking-widest text-outline">Email Address</label>
                  <input
                    className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                    placeholder="scholar@lyceum.edu"
                    type="email"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs uppercase tracking-widest text-outline">Phone Number (Security)</label>
                <input
                  className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs uppercase tracking-widest text-outline">Password</label>
                <input
                  className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
              <div className="space-y-4 pt-2">
                <label className="block font-label text-xs uppercase tracking-widest text-outline">Security Preferences</label>
                <div className="flex items-center gap-3">
                  <input defaultChecked className="rounded border-outline-variant accent-secondary" id="2fa_sms" type="checkbox" />
                  <label className="text-sm font-medium" htmlFor="2fa_sms">
                    Enable 2FA via SMS (Recommended)
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <input className="rounded border-outline-variant accent-secondary" id="2fa_app" type="checkbox" />
                  <label className="text-sm font-medium" htmlFor="2fa_app">
                    Authenticator App Backup
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <input className="rounded border-outline-variant accent-secondary" id="anonymous_mode" type="checkbox" />
                  <label className="text-sm font-medium" htmlFor="anonymous_mode">
                    Enable Anonymous Matchmaking
                  </label>
                </div>
              </div>
              <Link
                href="/dashboard"
                className="block w-full rounded-xl bg-primary py-4 text-center font-headline text-lg font-bold text-white hover:opacity-90"
              >
                Begin My Trial
              </Link>
              <p className="text-center text-xs text-outline">By signing up, you agree to our Ethical Conduct Guidelines.</p>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-surface-container px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-headline text-4xl font-bold">Membership Tiers</h2>
            <p className="mx-auto max-w-2xl text-on-surface-variant">
              Choose your level of engagement. Every tier starts with a 3-month complimentary trial of our premium features.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col rounded-xl bg-surface-container-lowest p-8 transition-transform hover:-translate-y-2">
              <span className="mb-2 font-label text-xs uppercase tracking-widest text-outline">Tier I</span>
              <h3 className="mb-6 font-headline text-2xl font-bold">Silver</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-outline">/mo</span>
              </div>
              <ul className="mb-10 flex-grow space-y-4">
                {["AI Lobby Access", "5 Rated Matches/mo", "Basic Analytics"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-green-600">check</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="w-full rounded-xl border-2 border-outline-variant py-3 text-center font-bold hover:bg-surface-container-low">
                Select Tier
              </Link>
            </div>
            <div className="relative flex flex-col rounded-xl border-2 border-secondary bg-surface-container-lowest p-8 shadow-lg transition-transform hover:-translate-y-2">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase text-white">
                Most Popular
              </div>
              <span className="mb-2 font-label text-xs uppercase tracking-widest text-outline">Tier II</span>
              <h3 className="mb-6 font-headline text-2xl font-bold text-secondary">Gold</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-outline">/mo</span>
              </div>
              <ul className="mb-10 flex-grow space-y-4">
                <li className="flex items-center gap-2 text-sm font-bold">
                  <span className="material-symbols-outlined text-secondary">check</span> Unlimited AI Bots
                </li>
                <li className="flex items-center gap-2 text-sm font-bold">
                  <span className="material-symbols-outlined text-secondary">check</span> Unlimited Matchups
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-secondary">check</span> Advanced Metrics
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-secondary">check</span> Priority Lobbying
                </li>
              </ul>
              <Link href="/pricing" className="w-full rounded-xl bg-secondary py-3 text-center font-bold text-white hover:opacity-90">
                Select Tier
              </Link>
            </div>
            <div className="flex flex-col rounded-xl bg-surface-container-lowest p-8 transition-transform hover:-translate-y-2">
              <span className="mb-2 font-label text-xs uppercase tracking-widest text-outline">Tier III</span>
              <h3 className="mb-6 font-headline text-2xl font-bold">Platinum</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold">$99</span>
                <span className="text-outline">/mo</span>
              </div>
              <ul className="mb-10 flex-grow space-y-4">
                {["Everything in Gold", "1:1 Coach Review", "Recorded Archives", "Custom HUD Themes"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-on-tertiary-container">check</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="w-full rounded-xl border-2 border-outline-variant py-3 text-center font-bold hover:bg-surface-container-low">
                Select Tier
              </Link>
            </div>
            <div className="flex flex-col rounded-xl bg-primary p-8 text-white transition-transform hover:-translate-y-2">
              <span className="mb-2 font-label text-xs uppercase tracking-widest text-on-primary-container">Tier IV</span>
              <h3 className="mb-6 font-headline text-2xl font-bold text-tertiary-fixed">Diamond</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold">$249</span>
                <span className="text-on-primary-container">/mo</span>
              </div>
              <ul className="mb-10 flex-grow space-y-4">
                {["Private Lyceum Room", "Tournament Hosting", "API Access", "White-glove Support"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-tertiary-fixed">check</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button type="button" className="w-full rounded-xl bg-white py-3 font-bold text-primary hover:opacity-90">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
