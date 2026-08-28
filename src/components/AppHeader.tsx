import Link from "next/link";

export function AppHeader({
  envReady,
}: {
  envReady: boolean;
}) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Chrome desktop
          </p>
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Performance Management System
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex gap-1 text-sm">
            <Link
              href="/"
              className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              Overview
            </Link>
            <Link
              href="/people"
              className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              People
            </Link>
          </nav>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              envReady
                ? "bg-emerald-50 text-emerald-800"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            {envReady ? "Supabase configured" : "Demo directory"}
          </span>
        </div>
      </div>
    </header>
  );
}

export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anonKey &&
      !url.includes("your-project-ref") &&
      anonKey !== "your-anon-key",
  );
}
