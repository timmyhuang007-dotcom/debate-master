"use client";

import Link from "next/link";
import { useState } from "react";

type NavKey = "lobby" | "arena" | "pricing";

const links: { key: NavKey; href: string; label: string }[] = [
  { key: "lobby", href: "/lobby", label: "Lobby" },
  { key: "arena", href: "/arena", label: "Arena" },
  { key: "pricing", href: "/pricing", label: "Pricing" },
];

export function AppTopNav({
  active,
  showAuth = true,
}: {
  active: NavKey;
  showAuth?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#f2fbfd] px-4 dark:bg-slate-950 md:px-8">
      <Link href="/" className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white">
        Debate Masters
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        {links.map(({ key, href, label }) => {
          const isActive = active === key;
          return (
            <Link
              key={href}
              href={href}
              className={`font-headline text-lg font-bold tracking-tight transition-colors duration-200 ${
                isActive
                  ? "border-b-2 border-[#944a00] pb-1 text-black dark:text-white"
                  : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        {showAuth ? (
          <>
            <Link
              href="/login"
              className="hidden rounded-lg px-5 py-2 font-headline font-bold text-on-surface hover:opacity-80 md:block"
            >
              Login
            </Link>
            <Link
              href="/#join"
              className="rounded-xl bg-primary px-4 py-2 font-headline text-sm font-bold text-white active:scale-95 md:px-6"
            >
              Sign Up
            </Link>
            <button
              type="button"
              className="rounded-lg p-2 text-on-surface md:hidden"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </>
        ) : null}
      </div>
      {open ? (
        <div className="absolute left-0 right-0 top-16 border-b border-outline-variant/30 bg-[#f2fbfd] p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {links.map(({ key, href, label }) => {
              const isActive = active === key;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`font-headline font-bold ${isActive ? "text-[#944a00]" : "text-on-surface"}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
            <Link href="/login" className="font-headline font-bold text-slate-500" onClick={() => setOpen(false)}>
              Login
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
