"use client";

import { useState } from "react";
import { IMAGES } from "@/lib/images";

export function PricingClient() {
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <section className="relative mb-16 text-center md:text-left">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h1 className="mb-6 font-headline text-6xl font-extrabold leading-none tracking-tighter md:text-7xl">
              Elevate Your <span className="italic text-secondary">Intellect.</span>
            </h1>
            <p className="mb-8 max-w-lg text-xl leading-relaxed text-on-surface-variant">
              Join the modern Lyceum. Choose a tier that matches your ambition and gain access to the world&apos;s most
              sophisticated debating arena.
            </p>
            <div className="inline-flex items-center gap-4 rounded-xl border border-secondary/20 bg-secondary-container/20 p-4">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                stars
              </span>
              <p className="font-headline font-bold text-on-secondary-container">3-month free trial with Silver membership</p>
            </div>
          </div>
          <div className="relative hidden h-64 overflow-hidden rounded-xl md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="h-full w-full object-cover" src={IMAGES.pricingLibrary} />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/40 to-transparent" />
          </div>
        </div>
      </section>

      <div className="mb-12 flex items-center justify-center gap-4">
        <span className={`font-headline font-bold ${!annual ? "text-on-surface" : "text-on-surface-variant"}`}>Monthly</span>
        <div className="relative inline-block h-8 w-14 align-middle transition duration-200 ease-in select-none">
          <input
            checked={annual}
            className="toggle-checkbox absolute left-1 top-1 block h-6 w-6 cursor-pointer appearance-none rounded-full border-4 border-gray-300 bg-white transition-all duration-300 ease-in-out checked:left-7 checked:border-[#944a00]"
            id="billing-toggle"
            type="checkbox"
            onChange={(e) => setAnnual(e.target.checked)}
          />
          <label
            className={`block h-8 cursor-pointer overflow-hidden rounded-full transition-colors duration-300 ${annual ? "bg-[#944a00]" : "bg-gray-300"}`}
            htmlFor="billing-toggle"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-headline font-bold text-on-surface">Annual</span>
          <span className="rounded bg-secondary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-tight text-secondary">
            Save 20%
          </span>
        </div>
      </div>

      <p className="mb-8 text-center text-sm text-on-surface-variant">
        {annual ? "Showing annual billing (mock toggle — prices unchanged in prototype)." : "Showing monthly billing."}
      </p>
    </>
  );
}
