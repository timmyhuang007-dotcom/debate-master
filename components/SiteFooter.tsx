const footerLinks = [
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Contact Support" },
  { href: "#", label: "Community Guidelines" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-slate-200/20 bg-slate-50 py-8">
      <div className="flex w-full flex-col items-center justify-between gap-6 px-8 md:flex-row md:px-12">
        <p className="font-body text-xs uppercase tracking-widest text-slate-500">
          © {new Date().getFullYear()} Debate Masters. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {footerLinks.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="font-body text-xs uppercase tracking-widest text-slate-500 underline underline-offset-4 transition-colors hover:text-amber-600"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
