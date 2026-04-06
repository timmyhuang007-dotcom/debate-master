import Link from "next/link";
import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";
import { PricingClient } from "./PricingClient";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <MarketingNav />
      <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-12">
        <PricingClient />

        <div className="mb-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8 transition-all hover:shadow-2xl">
            <div className="mb-6">
              <h3 className="font-headline text-xl font-bold uppercase tracking-widest text-on-surface-variant">Silver</h3>
              <div className="mt-4 flex items-baseline">
                <span className="font-headline text-4xl font-extrabold">$0</span>
                <span className="ml-2 text-on-surface-variant">/month</span>
              </div>
              <p className="mt-2 text-sm font-bold text-secondary">Includes 3-month free trial</p>
            </div>
            <ul className="mb-8 flex-grow space-y-4">
              {[
                "Limited Ad-support",
                "5 puzzles per day",
                "Weekly instruction sessions",
                "Custom Avatar",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">check_circle</span>
                  <span className={i === 3 ? "text-on-surface-variant/50 line-through" : ""}>{t}</span>
                </li>
              ))}
            </ul>
            <button type="button" className="w-full rounded-xl border border-outline-variant py-3 font-headline font-bold hover:bg-surface-container">
              Start Trial
            </button>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-xl bg-primary p-8 text-on-primary shadow-xl md:-translate-y-4">
            <div className="absolute right-0 top-0 bg-secondary p-2 text-[10px] font-bold uppercase tracking-tighter text-on-secondary">
              Most Popular
            </div>
            <div className="mb-6">
              <h3 className="font-headline text-xl font-bold uppercase tracking-widest text-on-primary-container">Gold</h3>
              <div className="mt-4 flex items-baseline">
                <span className="font-headline text-4xl font-extrabold">$19</span>
                <span className="ml-2 text-on-primary-container">/month</span>
              </div>
            </div>
            <ul className="mb-8 flex-grow space-y-4">
              {["No Third-party Ads", "Unlimited daily puzzles", "Daily instruction frequency", "Basic Avatar Customizer"].map(
                (t) => (
                  <li key={t} className="flex items-start gap-3 text-sm">
                    <span className="material-symbols-outlined mt-1 text-sm text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    {t}
                  </li>
                ),
              )}
            </ul>
            <Link href="/dashboard" className="w-full rounded-xl bg-secondary py-3 text-center font-headline font-bold text-on-secondary hover:opacity-90">
              Select Gold
            </Link>
          </div>

          <div className="flex flex-col rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8">
            <div className="mb-6">
              <h3 className="font-headline text-xl font-bold uppercase tracking-widest text-on-surface-variant">Platinum</h3>
              <div className="mt-4 flex items-baseline">
                <span className="font-headline text-4xl font-extrabold">$49</span>
                <span className="ml-2 text-on-surface-variant">/month</span>
              </div>
            </div>
            <ul className="mb-8 flex-grow space-y-4">
              {["Ad-free Experience", "Priority matchmaking", "Real-time coaching tools", "Full Avatar Suite"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">check_circle</span>
                  {t}
                </li>
              ))}
            </ul>
            <button type="button" className="w-full rounded-xl border border-outline-variant py-3 font-headline font-bold hover:bg-surface-container">
              Select Platinum
            </button>
          </div>

          <div className="flex flex-col rounded-xl border-2 border-primary bg-surface-container-lowest p-8">
            <div className="mb-6">
              <h3 className="font-headline text-xl font-bold uppercase tracking-widest text-on-surface-variant">Diamond</h3>
              <div className="mt-4 flex items-baseline">
                <span className="font-headline text-4xl font-extrabold">$99</span>
                <span className="ml-2 text-on-surface-variant">/month</span>
              </div>
            </div>
            <ul className="mb-8 flex-grow space-y-4">
              <li className="flex items-start gap-3 text-sm font-bold">
                <span className="material-symbols-outlined mt-1 text-sm text-tertiary">verified</span>
                10 Tournament Tickets
              </li>
              {["1-on-1 Grandmaster mentor", "Priority Tournament Entry", "All Exclusive Items"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">check_circle</span>
                  {t}
                </li>
              ))}
            </ul>
            <button type="button" className="w-full rounded-xl bg-primary py-3 font-headline font-bold text-on-primary hover:bg-slate-800">
              Select Diamond
            </button>
          </div>
        </div>

        <section className="mt-12 overflow-x-auto rounded-xl bg-surface-container-low p-8 md:p-12">
          <h2 className="mb-10 font-headline text-3xl font-bold">Detailed Feature Comparison</h2>
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant/30">
                <th className="py-6 font-headline font-bold text-on-surface-variant">Features</th>
                <th className="py-6 text-center font-headline font-bold">Silver</th>
                <th className="py-6 text-center font-headline font-bold">Gold</th>
                <th className="py-6 text-center font-headline font-bold">Platinum</th>
                <th className="py-6 text-center font-headline font-bold">Diamond</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Ads", "Ad-supported", "No Third-party", "Pure Ad-free", "Pure Ad-free"],
                ["Puzzles Per Day", "5", "Unlimited", "Unlimited", "Unlimited"],
                ["Instruction Frequency", "Weekly", "Daily", "Live Access", "On-demand"],
                ["Tournament Priority", "Standard", "Standard", "High", "Immediate"],
                ["Custom Avatars", "None", "Basic", "Full Unlock", "Exclusive Items"],
                ["Review Limits", "Last 3 Debates", "Last 50 Debates", "Full History", "Full History"],
                ["Tournament Tickets", "—", "—", "2 per Month", "10 per Month"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-outline-variant/10">
                  <td className="py-5 font-medium">{row[0]}</td>
                  <td className="py-5 text-center text-sm">{row[1]}</td>
                  <td className="py-5 text-center text-sm font-bold">{row[2]}</td>
                  <td className="py-5 text-center text-sm font-bold">{row[3]}</td>
                  <td className="py-5 text-center text-sm font-bold text-secondary">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-24">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {[
              {
                q: "Can I change plans later?",
                a: "Yes, you can upgrade or downgrade your plan at any time from your account settings. Upgrades take effect immediately.",
              },
              {
                q: 'What are "puzzles"?',
                a: "Puzzles are logic and rhetoric exercises designed to improve your argument construction speed and fallacy detection.",
              },
              {
                q: "Is there a student discount?",
                a: "We offer special academic pricing for verified students and debate coaches. Contact our support team for details.",
              },
              {
                q: "How do tournament tickets work?",
                a: "Tickets grant you entry into officially sanctioned Debate Masters tournaments with prize pools. They roll over each month.",
              },
            ].map((f) => (
              <div key={f.q} className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-6">
                <h4 className="mb-3 font-headline text-lg font-bold">{f.q}</h4>
                <p className="text-sm leading-relaxed text-on-surface-variant">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
