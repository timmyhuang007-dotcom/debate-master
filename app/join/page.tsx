"use client";

import type { InputHTMLAttributes } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { IMAGES } from "@/lib/images";

export default function JoinPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background p-4 font-body text-on-surface">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.onboardingBg})` }}
        />
        <div className="absolute inset-0 bg-primary/20 backdrop-brightness-50" />
      </div>

      <main className="w-full max-w-5xl overflow-hidden rounded-xl shadow-2xl">
        <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
          <div className="glass-panel flex flex-col justify-between border-r border-outline-variant/10 p-8 md:p-12 lg:col-span-5">
            <div>
              <div className="mb-12 font-headline text-3xl font-bold italic text-primary">
                Debate Masters
              </div>
              <h1 className="mb-6 -ml-1 font-headline text-5xl leading-tight text-primary md:text-6xl">
                Enter the <br />
                <span className="text-tertiary">Modern Lyceum.</span>
              </h1>
              <p className="max-w-xs text-lg leading-relaxed text-secondary">
                Join a prestigious community dedicated to the art of rhetoric, critical thinking,
                and structured discourse.
              </p>
            </div>
            <div className="mt-12">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                  <Icon name="auto_awesome" />
                </div>
                <div>
                  <div className="text-sm font-label uppercase tracking-widest text-secondary">
                    Verified Excellence
                  </div>
                  <div className="font-headline text-xl text-primary">Gold Member Community</div>
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-outline">
                Step 1 of 2: Identity Registration
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-8 md:p-12 lg:col-span-7">
            <form className="space-y-8" action="#" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field label="Username" placeholder="e.g. OratorPrime" type="text" autoComplete="username" />
                <Field
                  label="Email Address"
                  placeholder="name@academy.edu"
                  type="email"
                  autoComplete="email"
                />
                <Field label="Phone Number" placeholder="+1 (555) 000-0000" type="tel" />
                <Field
                  label="Secret Password"
                  placeholder="••••••••"
                  type="password"
                  autoComplete="new-password"
                />
              </div>
              <hr className="border-outline-variant/20" />
              <div className="space-y-4">
                <label className="text-xs font-label uppercase tracking-wider text-secondary">
                  Academic Role
                </label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <button
                    type="button"
                    className="group rounded-lg border border-outline-variant/30 bg-surface p-4 text-left transition-all hover:border-tertiary"
                  >
                    <Icon name="school" className="mb-2 text-primary group-hover:text-tertiary" />
                    <div className="font-bold text-primary">Student</div>
                    <div className="text-xs text-secondary">Learning the craft</div>
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border-2 border-tertiary bg-tertiary-container/10 p-4 text-left transition-all"
                  >
                    <Icon name="work" className="mb-2 text-tertiary" filled />
                    <div className="font-bold text-on-tertiary-container">Professional</div>
                    <div className="text-xs text-on-tertiary-container/70">Industry expert</div>
                  </button>
                  <button
                    type="button"
                    className="group rounded-lg border border-outline-variant/30 bg-surface p-4 text-left transition-all hover:border-tertiary"
                  >
                    <Icon name="history_edu" className="mb-2 text-primary group-hover:text-tertiary" />
                    <div className="font-bold text-primary">Educator</div>
                    <div className="text-xs text-secondary">Mentoring others</div>
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-xs font-label uppercase tracking-wider text-secondary">
                  Reason for Joining
                </label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-sm border-none bg-surface-container-highest px-4 py-3 focus:ring-0">
                    <option>Enhancing Public Speaking Skills</option>
                    <option>Competitive Tournament Participation</option>
                    <option>Networking with Intellects</option>
                    <option>Academic Research Support</option>
                    <option>Personal Growth & Logic Training</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                    <Icon name="expand_more" className="text-secondary" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center justify-between gap-6 pt-6 md:flex-row">
                <Link
                  href="/dashboard"
                  className="text-sm text-secondary underline underline-offset-4 hover:text-primary"
                >
                  Already have an account?
                </Link>
                <Link
                  href="/dashboard"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-10 py-4 font-bold text-on-primary transition-all hover:brightness-110 md:w-auto"
                >
                  Initialize Profile
                  <Icon name="arrow_forward" />
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <div className="pointer-events-none fixed bottom-6 text-[10px] uppercase tracking-widest text-white/40">
        Debate Masters Architecture v1.0 • Authorized Entry Only
      </div>
    </div>
  );
}

function Field({
  label,
  ...input
}: {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-label uppercase tracking-wider text-secondary">{label}</label>
      <input
        className="w-full rounded-sm border-none bg-surface-container-highest px-4 py-3 transition-all focus:border-b-2 focus:border-primary focus:ring-0"
        {...input}
      />
    </div>
  );
}
