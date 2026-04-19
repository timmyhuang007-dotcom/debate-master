import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { IMAGES } from "@/lib/images";

export function ArenaTopNav() {
  return (
    <nav className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#f2fbfd] px-4 dark:bg-slate-950 md:px-8">
      <Link href="/" className="font-headline text-2xl font-black tracking-tighter text-black dark:text-white">
        Debate Masters
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        <Link className="font-headline text-lg font-bold text-slate-500 hover:text-black dark:text-slate-400" href="/lobby">
          Lobby
        </Link>
        <Link className="border-b-2 border-[#944a00] pb-1 font-headline text-lg font-bold text-black dark:text-white" href="/arena">
          Arena
        </Link>
        <Link className="font-headline text-lg font-bold text-slate-500 hover:text-black dark:text-slate-400" href="/pricing">
          Pricing
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <LogoutButton className="rounded-xl border border-outline-variant bg-transparent px-4 py-2 text-sm font-bold text-slate-600 transition-colors hover:bg-white dark:text-slate-300" />
        <div className="h-8 w-8 overflow-hidden rounded-full bg-surface-container-highest">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="h-full w-full object-cover" src={IMAGES.arenaNavAvatar} />
        </div>
      </div>
    </nav>
  );
}
