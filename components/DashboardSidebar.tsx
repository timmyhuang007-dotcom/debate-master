"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";
import { Icon } from "./Icon";

const items = [
  { href: "/dashboard", label: "My Debates", icon: "gavel" as const, key: "debates" as const },
  {
    href: "/tournaments",
    label: "Rankings",
    icon: "military_tech" as const,
    key: "rankings" as const,
  },
  { href: "#", label: "History", icon: "history" as const, key: "history" as const },
  { href: "#", label: "Settings", icon: "settings" as const, key: "settings" as const },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const isTournaments = pathname === "/tournaments";

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col space-y-2 bg-slate-50/50 pb-8 pl-4 pr-4 pt-24 backdrop-blur-lg md:flex lg:z-auto">
      <div className="mb-6 px-4">
        <h2 className="font-headline text-xl text-indigo-900">Debater Profile</h2>
        <p className="text-sm font-medium text-slate-500">Gold Member</p>
      </div>
      <nav className="flex-1 space-y-1">
        {items.map(({ href, label, icon, key }) => {
          const isRankingsActive = key === "rankings" && pathname === "/tournaments";
          return (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 hover:translate-x-1 ${
                isRankingsActive
                  ? "bg-amber-100 text-amber-900"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon name={icon} filled={isRankingsActive} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
      <Link
        href="/tournaments"
        className={`mt-auto flex w-full items-center justify-center gap-2 rounded-md py-3 font-bold transition-all md:py-4 ${
          isTournaments
            ? "bg-tertiary text-on-tertiary hover:brightness-110"
            : "bg-primary text-on-primary hover:opacity-90 active:scale-95"
        }`}
      >
        <Icon name="add" />
        Start New Debate
      </Link>
      <LogoutButton className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 md:py-3">
        <Icon name="logout" className="text-base" />
        Log out
      </LogoutButton>
    </aside>
  );
}
