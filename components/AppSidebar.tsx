"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { LogoutButton } from "@/components/LogoutButton";
import { IMAGES } from "@/lib/images";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" as const },
  { href: "/lobby", label: "Debates", icon: "gavel" as const },
  { href: "/pricing", label: "Memberships", icon: "military_tech" as const },
  { href: "#", label: "Settings", icon: "settings" as const },
];

export function AppSidebar({ active }: { active: "dashboard" | "lobby" }) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100vh-4rem)] w-64 flex-col bg-[#f2fbfd] p-4 dark:bg-slate-950 lg:flex">
      <div className="mb-6 flex items-center gap-3 rounded-xl bg-surface-container-low p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="h-10 w-10 rounded-full bg-white"
          src={IMAGES.lobbySidebarUser}
          width={40}
          height={40}
        />
        <div>
          <p className="text-sm font-bold text-black">The Architect</p>
          <p className="text-[10px] uppercase tracking-widest text-slate-500">Gold Member • Level 42</p>
        </div>
      </div>
      <nav className="flex-1 space-y-2">
        {items.map(({ href, label, icon }) => {
          const isDebates = label === "Debates";
          const isDashboard = label === "Dashboard";
          const selected =
            (active === "dashboard" && isDashboard) ||
            (active === "lobby" && isDebates) ||
            (pathname === href && href !== "#");
          return (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                selected
                  ? "translate-x-1 bg-[#ffffff] font-bold text-[#944a00] shadow-sm dark:bg-slate-800"
                  : "text-slate-600 hover:bg-[#ecf5f7] dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              <Icon name={icon} filled={selected && (isDebates || isDashboard)} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto space-y-4">
        <Link
          href="/lobby"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 font-bold text-white active:scale-95"
        >
          <Icon name="add" className="text-sm" />
          Start New Debate
        </Link>
        <LogoutButton className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-body text-sm text-slate-600 transition-colors hover:bg-[#ecf5f7] hover:text-black dark:hover:bg-slate-800">
          <Icon name="logout" />
          <span>Log out</span>
        </LogoutButton>
        <a className="flex items-center gap-3 px-4 py-3 font-body text-sm text-slate-600 transition-colors hover:text-black" href="#">
          <Icon name="help" />
          <span>Help Center</span>
        </a>
      </div>
    </aside>
  );
}
