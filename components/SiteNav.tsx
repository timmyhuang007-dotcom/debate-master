"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/#skills", label: "Skills" },
];

type SiteNavProps = {
  /** When false, omits main nav links (e.g. onboarding). */
  showMainNav?: boolean;
};

export function SiteNav({ showMainNav = true }: SiteNavProps) {
  const pathname = usePathname();
  const showSearch = pathname === "/membership";

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-surface/70 px-8 py-4 shadow-xl shadow-indigo-900/5 backdrop-blur-md transition-all duration-200">
      <Link
        href="/"
        className="font-headline text-2xl font-bold italic text-indigo-900"
      >
        Debate Masters
      </Link>
      {showMainNav && (
        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => {
            const active =
              href === "/dashboard"
                ? pathname === "/" || pathname === "/dashboard"
                : href === "/tournaments"
                  ? pathname === "/tournaments"
                  : false;
            return (
              <Link
                key={href}
                href={href}
                className={`font-body text-sm tracking-wide transition-colors ${
                  active
                    ? "border-b-2 border-amber-500 pb-1 font-bold text-indigo-900"
                    : "font-medium text-slate-600 hover:text-indigo-900"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
      <div className="flex items-center gap-4 md:gap-6">
        {showMainNav && showSearch && (
          <div className="relative hidden lg:block">
            <input
              type="search"
              placeholder="Search debates..."
              className="w-64 rounded-sm border-none bg-surface-container-highest px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              readOnly
              aria-label="Search debates"
            />
          </div>
        )}
        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            className="rounded-full p-2 text-indigo-900 transition-colors hover:bg-slate-100"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <LogoutButton className="rounded-full border border-indigo-200/80 bg-surface px-3 py-1.5 font-body text-xs font-semibold text-indigo-900 transition-colors hover:bg-indigo-50 md:text-sm">
            Log out
          </LogoutButton>
        </div>
      </div>
    </nav>
  );
}
