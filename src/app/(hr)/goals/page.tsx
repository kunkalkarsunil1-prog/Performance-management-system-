import Link from "next/link";
import { DEMO_GOALS, personName } from "@/data/demoPerformance";

export default function GoalsPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight">Goals</h2>
      <p className="mt-2 text-sm text-slate-600">
        {DEMO_GOALS.length} goals with status and manager approval.
      </p>
      <ul className="mt-6 space-y-3">
        {DEMO_GOALS.map((goal) => (
          <li
            key={goal.id}
            className="flex items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <h3 className="text-base font-semibold">{goal.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{goal.description}</p>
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
            <div className="flex shrink-0 gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-2 py-1 font-medium text-slate-700">
                {goal.status}
              </span>
              <span className="rounded-full bg-amber-50 px-2 py-1 font-medium text-amber-800">
                {goal.approval_status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
