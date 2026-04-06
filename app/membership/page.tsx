import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import { IMAGES } from "@/lib/images";

export default function MembershipPage() {
  return (
    <AppShell>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-surface" />
        <div
          className="absolute inset-0 scale-110 opacity-20"
          style={{
            backgroundImage: `url(${IMAGES.membershipBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(45deg, rgba(0,6,102,0.02) 25%, transparent 25%), linear-gradient(-45deg, rgba(0,6,102,0.02) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(0,6,102,0.02) 75%), linear-gradient(-45deg, transparent 75%, rgba(0,6,102,0.02) 75%)`,
            backgroundSize: "40px 40px",
            backgroundPosition: "0 0, 0 20px, 20px -20px, -20px 0px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-7xl flex-grow px-6 pb-20 pt-32">
        <section className="relative mb-20 text-center md:text-left">
          <h1 className="mb-6 max-w-3xl font-headline text-5xl font-bold leading-none tracking-tighter text-primary md:text-7xl">
            Elevate Your <span className="italic text-tertiary">Discourse.</span>
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-secondary">
            Choose a membership tier that matches your competitive spirit. Gain exclusive access to
            elite tournaments, daily analytical puzzles, and the prestigious halls of the Modern
            Lyceum.
          </p>
          <div className="absolute -left-12 top-0 hidden h-full w-1 bg-tertiary opacity-20 md:block" />
        </section>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <Tier
            name="Silver"
            badge="bg-secondary-fixed text-on-secondary-fixed"
            price={19}
            border="border-secondary-fixed"
            features={[
              { icon: "extension", text: "5 Daily Puzzles" },
              { icon: "confirmation_number", text: "1 Tournament Ticket" },
              { icon: "history", text: "30-day History" },
            ]}
            cta="Select Silver"
            ctaClass="bg-primary text-on-primary hover:brightness-110"
          />
          <div className="glass-panel relative flex h-full flex-col border-t-4 border-tertiary p-8 transition-transform duration-300 hover:-translate-y-2">
            <div className="absolute -top-3 right-4 bg-tertiary px-3 py-1 text-[10px] font-bold uppercase tracking-tighter text-on-tertiary">
              Popular Choice
            </div>
            <div className="mb-8">
              <span className="rounded-sm bg-tertiary-fixed px-3 py-1 text-xs font-bold uppercase tracking-widest text-on-tertiary-fixed">
                Gold
              </span>
              <h2 className="mt-4 font-headline text-4xl font-bold text-primary">
                $49<span className="text-sm font-normal text-secondary">/mo</span>
              </h2>
            </div>
            <div className="mb-10 flex-grow space-y-4">
              <Feature icon="extension" text="15 Daily Puzzles" bold />
              <Feature icon="confirmation_number" text="5 Tournament Tickets" bold />
              <Feature icon="military_tech" text="Custom Profile Medals" />
              <Feature icon="group" text="Elite Club Access" />
            </div>
            <Link
              href="/dashboard"
              className="w-full rounded-sm bg-tertiary-container py-3 text-center font-bold text-on-tertiary-container hover:brightness-110"
            >
              Select Gold
            </Link>
          </div>
          <Tier
            name="Platinum"
            badge="bg-surface-variant text-on-surface-variant border border-outline-variant/20"
            price={99}
            border="border-outline-variant"
            features={[
              { icon: "extension", text: "Unlimited Puzzles" },
              { icon: "confirmation_number", text: "15 Tournament Tickets" },
              { icon: "verified_user", text: "Priority Matchmaking" },
              { icon: "school", text: "Masterclass Seminars" },
            ]}
            cta="Select Platinum"
            ctaClass="bg-primary text-on-primary hover:brightness-110"
          />
          <div className="flex h-full flex-col border-t-4 border-primary-fixed bg-primary p-8 text-on-primary transition-transform duration-300 hover:-translate-y-2">
            <div className="mb-8">
              <span className="rounded-sm bg-primary-fixed px-3 py-1 text-xs font-bold uppercase tracking-widest text-on-primary-fixed">
                Diamond
              </span>
              <h2 className="mt-4 font-headline text-4xl font-bold text-on-primary">
                $149<span className="text-sm font-normal opacity-70">/mo</span>
              </h2>
            </div>
            <div className="mb-10 flex-grow space-y-4">
              <div className="flex items-start gap-3">
                <Icon name="all_inclusive" className="text-lg text-tertiary-fixed" />
                <p className="text-sm font-bold">Infinite Everything</p>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="diamond" className="text-lg text-tertiary-fixed" />
                <p className="text-sm">Pro Tournament Pass</p>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="psychology" className="text-lg text-tertiary-fixed" />
                <p className="text-sm">1-on-1 Coaching Session</p>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="stadium" className="text-lg text-tertiary-fixed" />
                <p className="text-sm">Hall of Fame Induction</p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="w-full rounded-sm bg-tertiary-fixed py-3 text-center font-bold text-on-tertiary-fixed hover:brightness-110"
            >
              Claim Diamond
            </Link>
          </div>
        </div>

        <section className="mt-32 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl bg-surface-container-highest p-1 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full rounded-lg" alt="" src={IMAGES.provingGrounds} />
              <div className="glass-panel absolute bottom-6 left-6 right-6 rounded-lg p-6">
                <h3 className="mb-2 font-headline text-2xl font-bold text-primary">
                  The Proving Grounds
                </h3>
                <p className="text-sm text-secondary">
                  Tournament tickets grant you entry to live-streamed debates where your rhetoric is
                  judged by our expert council and community peers.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2 className="mb-6 font-headline text-4xl font-bold leading-tight text-primary">
              Why Upgrade to <span className="italic">Gold?</span>
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-tertiary-fixed">
                  <Icon name="bolt" className="text-sm text-tertiary" />
                </div>
                <div>
                  <h4 className="font-bold text-indigo-900">Triple the Intellect</h4>
                  <p className="text-sm text-secondary">
                    15 daily puzzles instead of 5 means faster cognitive growth and ranking climbs.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-tertiary-fixed">
                  <Icon name="trophy" className="text-sm text-tertiary" />
                </div>
                <div>
                  <h4 className="font-bold text-indigo-900">Competitive Edge</h4>
                  <p className="text-sm text-secondary">
                    5 tournament tickets monthly allow you to maintain a consistent competitive
                    presence in the leagues.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}

function Tier({
  name,
  badge,
  price,
  features,
  cta,
  ctaClass,
  border,
}: {
  name: string;
  badge: string;
  price: number;
  features: { icon: string; text: string; bold?: boolean }[];
  cta: string;
  ctaClass: string;
  border: string;
}) {
  return (
    <div
      className={`glass-panel flex h-full flex-col border-t-4 p-8 transition-transform duration-300 hover:-translate-y-2 ${border}`}
    >
      <div className="mb-8">
        <span className={`rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-widest ${badge}`}>
          {name}
        </span>
        <h2 className="mt-4 font-headline text-4xl font-bold text-primary">
          ${price}
          <span className="text-sm font-normal text-secondary">/mo</span>
        </h2>
      </div>
      <div className="mb-10 flex-grow space-y-4">
        {features.map((f) => (
          <Feature key={f.text} icon={f.icon} text={f.text} bold={f.bold} />
        ))}
      </div>
      <Link href="/dashboard" className={`w-full rounded-sm py-3 text-center font-bold ${ctaClass}`}>
        {cta}
      </Link>
    </div>
  );
}

function Feature({
  icon,
  text,
  bold,
}: {
  icon: string;
  text: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon name={icon} className="text-lg text-tertiary" />
      <p className={`text-sm ${bold ? "font-bold" : ""}`}>{text}</p>
    </div>
  );
}
