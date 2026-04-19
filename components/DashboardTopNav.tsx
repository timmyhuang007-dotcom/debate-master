import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { IMAGES } from "@/lib/images";

export function DashboardTopNav() {
  return (
    <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#f2fbfd] px-4 dark:bg-slate-950 md:px-8">
      <Link href="/" className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white">
        Debate Masters
      </Link>
      <nav className="hidden items-center gap-8 font-headline text-lg font-bold tracking-tight md:flex">
        <Link className="text-slate-500 transition-colors hover:text-black dark:text-slate-400 dark:hover:text-white" href="/lobby">
          Lobby
        </Link>
        <Link className="text-slate-500 transition-colors hover:text-black dark:text-slate-400 dark:hover:text-white" href="/arena">
          Arena
        </Link>
        <Link className="text-slate-500 transition-colors hover:text-black dark:text-slate-400 dark:hover:text-white" href="/pricing">
          Pricing
        </Link>
      </nav>
      <div className="flex items-center gap-3 md:gap-4">
        <LogoutButton className="rounded-lg px-3 py-2 font-headline text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-black dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white" />
        <div className="relative hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input
            className="w-64 rounded-xl border-none bg-surface-container-low py-1 pl-10 pr-4 focus:ring-2 focus:ring-secondary"
            placeholder="Search arguments..."
            type="search"
            readOnly
            aria-label="Search arguments"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="h-10 w-10 rounded-full border-2 border-secondary-container object-cover"
          src={IMAGES.dashboardHeaderAvatar}
          width={40}
          height={40}
        />
      </div>
    </header>
  );
}
