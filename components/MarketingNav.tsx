"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/lobby", label: "Lobby" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
] as const;

export function MarketingNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-outline-variant/30 bg-[#f2fbfd] px-4 md:px-8 dark:bg-slate-950">
      <Link
        href="/"
        className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white"
      >
        Debate Masters
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        {links.map(({ href, label }) => {
          const active =
            href === "/lobby"
              ? pathname === "/" || pathname === "/lobby"
              : href === "/pricing"
                ? pathname === "/pricing"
                : false;
          return (
            <Link
              key={href}
              href={href}
              className={`font-headline text-lg font-bold tracking-tight transition-colors active:scale-95 ${
                active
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
        <Link
          href="/login"
          className="hidden font-headline text-lg font-bold text-slate-500 hover:text-black dark:text-slate-400 dark:hover:text-white md:block"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="rounded-xl bg-primary px-4 py-2 font-headline text-sm font-bold text-white hover:opacity-90 active:scale-95 md:px-6"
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
      </div>
      {open ? (
        <div className="absolute left-0 right-0 top-16 border-b border-outline-variant/30 bg-[#f2fbfd] p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-headline font-bold text-on-surface"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link href="/login" className="font-headline font-bold text-slate-500" onClick={() => setOpen(false)}>
              Login
            </Link>
            <Link href="/signup" className="font-headline font-bold text-primary" onClick={() => setOpen(false)}>
              Sign Up
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
