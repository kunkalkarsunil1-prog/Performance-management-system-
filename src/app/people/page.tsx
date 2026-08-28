import Link from "next/link";
import { AppHeader, isSupabaseConfigured } from "@/components/AppHeader";
import {
  DEMO_PROFILES,
  getDirectReports,
  getManagerName,
} from "@/data/demoEmployees";

export default function PeoplePage() {
  const envReady = isSupabaseConfigured();

  return (
    <div className="flex min-h-full flex-col">
      <AppHeader envReady={envReady} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">People</h2>
            <p className="mt-2 text-sm text-slate-600">
              {DEMO_PROFILES.length} demo employees and managers. Data is
              bundled with the app until Supabase is connected.
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Manager</th>
                <th className="px-4 py-3 font-medium">Reports</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_PROFILES.map((profile) => (
                <tr
                  key={profile.id}
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/people/${profile.id}`}
                      className="font-medium text-slate-900 hover:underline"
                    >
                      {profile.full_name}
                    </Link>
                    <p className="text-xs text-slate-500">{profile.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        profile.role === "Manager"
                          ? "bg-indigo-50 text-indigo-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {profile.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {profile.department}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {getManagerName(profile)}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {profile.role === "Manager"
                      ? getDirectReports(profile.id).length
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
