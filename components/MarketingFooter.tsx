export function MarketingFooter() {
  return (
    <footer className="flex w-full flex-col items-center justify-between gap-6 bg-black px-8 py-12 dark:bg-slate-950 md:flex-row">
      <div className="flex flex-col gap-2">
        <span className="font-headline text-2xl font-bold text-[#944a00]">Debate Masters</span>
        <p className="font-body text-xs uppercase tracking-wide text-slate-400">
          © {new Date().getFullYear()} Debate Masters. The Modern Lyceum.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {["Privacy Policy", "Terms of Service", "Ethical Conduct", "Community Guidelines"].map((label) => (
          <a
            key={label}
            href="#"
            className="font-body text-xs uppercase tracking-wide text-slate-400 transition-colors hover:text-[#289291]"
          >
            {label}
          </a>
        ))}
      </div>
      <div className="flex gap-4">
        <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-secondary">
          <span className="material-symbols-outlined text-sm">public</span>
        </div>
        <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-secondary">
          <span className="material-symbols-outlined text-sm">school</span>
        </div>
      </div>
    </footer>
  );
}
