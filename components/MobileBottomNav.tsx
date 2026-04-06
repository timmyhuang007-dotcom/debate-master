import Link from "next/link";
import { Icon } from "./Icon";

export function MobileBottomNav() {
  return (
    <nav className="glass-panel fixed bottom-0 left-0 z-50 flex w-full items-center justify-around py-4 md:hidden">
      <Link href="/dashboard" className="flex flex-col items-center font-bold text-primary">
        <Icon name="dashboard" filled />
        <span className="mt-1 text-[10px] uppercase">Dash</span>
      </Link>
      <Link href="/dashboard" className="flex flex-col items-center text-slate-400">
        <Icon name="gavel" />
        <span className="mt-1 text-[10px] uppercase">Debates</span>
      </Link>
      <Link href="/tournaments" className="flex flex-col items-center text-slate-400">
        <Icon name="emoji_events" />
        <span className="mt-1 text-[10px] uppercase">Compete</span>
      </Link>
      <Link href="/join" className="flex flex-col items-center text-slate-400">
        <Icon name="account_circle" />
        <span className="mt-1 text-[10px] uppercase">Me</span>
      </Link>
    </nav>
  );
}
