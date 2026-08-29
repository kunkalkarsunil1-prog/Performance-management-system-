import { AppHeader, isSupabaseConfigured } from "@/components/AppHeader";
import { HRDashboard } from "@/components/dashboard/HRDashboard";

export default function HRPage() {
  return (
    <div className="flex min-h-full flex-col">
      <AppHeader envReady={isSupabaseConfigured()} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
        <HRDashboard />
      </main>
    </div>
  );
}
