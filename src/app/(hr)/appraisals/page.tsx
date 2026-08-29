import Link from "next/link";
import { DEMO_APPRAISALS, personName } from "@/data/demoPerformance";

export default function AppraisalsPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight">Appraisals</h2>
      <p className="mt-2 text-sm text-slate-600">
        Q3 2026 cycle. Self and manager ratings use a 1–5 scale.
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Employee</th>
              <th className="px-4 py-3 font-medium">Self</th>
              <th className="px-4 py-3 font-medium">Manager</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_APPRAISALS.map((row) => (
              <tr
                key={row.id}
                className="border-b border-slate-100 last:border-0"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/people/${row.employee_id}`}
                    className="font-medium hover:underline"
                  >
                    {personName(row.employee_id)}
                  </Link>
                  <p className="text-xs text-slate-500">{row.self_feedback}</p>
                </td>
                <td className="px-4 py-3">{row.self_rating}</td>
                <td className="px-4 py-3">{row.manager_rating ?? "—"}</td>
                <td className="px-4 py-3">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
