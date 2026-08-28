import Link from "next/link";
import { AppHeader, isSupabaseConfigured } from "@/components/AppHeader";
import { DEMO_GOALS, personName } from "@/data/demoPerformance";

export default function GoalsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <AppHeader envReady={isSupabaseConfigured()} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <h2 className="text-3xl font-semibold tracking-tight">Goals</h2>
        <p className="mt-2 text-sm text-slate-600">
          {DEMO_GOALS.length} demo goals. Status and approval are shown for
          each owner.
        </p>
        <ul className="mt-8 space-y-3">
          {DEMO_GOALS.map((goal) => (
            <li
              key={goal.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold">{goal.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {goal.description}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Owner:{" "}
                    <Link
                      href={`/people/${goal.user_id}`}
                      className="font-medium text-slate-800 underline"
                    >
                      {personName(goal.user_id)}
                    </Link>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-slate-100 px-2 py-1 font-medium text-slate-700">
                    {goal.status}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-1 font-medium text-amber-800">
                    {goal.approval_status}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
