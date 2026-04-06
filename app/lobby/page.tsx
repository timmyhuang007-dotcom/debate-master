import { AppSidebar } from "@/components/AppSidebar";
import { AppTopNav } from "@/components/AppTopNav";
import { LobbyClient } from "./LobbyClient";

export default function LobbyPage() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <AppTopNav active="lobby" />
      <AppSidebar active="lobby" />
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-24 md:ml-64 md:px-12">
        <LobbyClient />
      </main>
    </div>
  );
}
