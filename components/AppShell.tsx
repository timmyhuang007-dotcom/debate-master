import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

export function AppShell({
  children,
  showNavLinks = true,
}: {
  children: React.ReactNode;
  showNavLinks?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav showMainNav={showNavLinks} />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </div>
  );
}
